import React, { useState, useRef, useEffect } from 'react';
import DocsLayout from '../docs/DocsLayout';
import { useDocumentMetadata } from '../legal/useDocumentMetadata';
import {
  parseAudioHeaders,
  analyzePcmSamples,
  buildSyntheticDemoWav,
  formatBytes,
  formatDuration
} from '../../utils/audioAnalyzer';
import {
  Upload,
  Activity,
  Play,
  Pause,
  FileAudio,
  Download,
  CheckCircle2,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

export default function AudioAnalyzer({ onNavigate }) {
  useDocumentMetadata({
    title: 'Browser Audio Inspector & Bitrate Forensics Tool | SonicWave',
    description: 'Inspect MP3, WAV, FLAC, M4A, and Ogg/Opus files locally in your browser. Verify true frequency cutoff, detect upscaled 320 kbps MP3s, check ID3v2 cover tags, peak dBFS, and crest factor.',
    canonical: 'https://ytmp-3-five.vercel.app/tools/audio-analyzer'
  });

  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [report, setReport] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackUrl, setPlaybackUrl] = useState('');

  const fileInputRef = useRef(null);
  const audioRef = useRef(null);
  const waveformCanvasRef = useRef(null);
  const spectrumCanvasRef = useRef(null);

  useEffect(() => {
    return () => {
      if (playbackUrl) URL.revokeObjectURL(playbackUrl);
    };
  }, [playbackUrl]);

  const drawVisuals = (analysis) => {
    if (!analysis) return;

    const waveCanvas = waveformCanvasRef.current;
    if (waveCanvas) {
      const ctx = waveCanvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = waveCanvas.clientWidth || 720;
      const height = 110;
      waveCanvas.width = width * dpr;
      waveCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const peaks = analysis.waveformPeaks || [];
      const barW = Math.max(2, (width - 16) / Math.max(1, peaks.length));
      const midY = height / 2;

      ctx.strokeStyle = 'rgba(237, 237, 237, 0.1)';
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      peaks.forEach((p, idx) => {
        const x = 8 + idx * barW;
        const barH = Math.max(2, p * (height - 16));
        ctx.fillStyle = p >= 0.99 ? '#e5484d' : '#1ed760';
        ctx.fillRect(x, midY - barH / 2, Math.max(1.5, barW - 2), barH);
      });
    }

    const specCanvas = spectrumCanvasRef.current;
    if (specCanvas) {
      const ctx = specCanvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = specCanvas.clientWidth || 720;
      const height = 150;
      specCanvas.width = width * dpr;
      specCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const bars = analysis.spectrumDb || [];
      const padBottom = 22;
      const plotH = height - padBottom - 8;
      const barW = Math.max(2, (width - 16) / Math.max(1, bars.length));

      bars.forEach((db, idx) => {
        const norm = Math.max(0, Math.min(1, (db + 90) / 90));
        const bh = norm * plotH;
        const x = 8 + idx * barW;
        ctx.fillStyle = norm > 0.7 ? '#1ed760' : norm > 0.35 ? '#4cc38a' : '#52525b';
        ctx.fillRect(x, 8 + plotH - bh, Math.max(1.5, barW - 2), bh);
      });

      // Reference marker near 16 kHz (typical 128 kbps MP3 shelf at 44.1 kHz sample rate)
      const nyquist = (analysis.decodedSampleRate || 44100) / 2;
      const markerFrac = Math.min(0.98, 16000 / Math.max(16000, nyquist));
      const markerX = 8 + markerFrac * (width - 16);
      ctx.strokeStyle = 'rgba(229, 72, 77, 0.75)';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(markerX, 6);
      ctx.lineTo(markerX, 8 + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#a1a1a6';
      ctx.font = '11px "IBM Plex Mono", monospace';
      ctx.fillText('0 Hz', 8, height - 6);
      ctx.fillStyle = '#e5484d';
      ctx.fillText('16 kHz shelf', Math.max(50, markerX - 42), height - 6);
      ctx.fillStyle = '#a1a1a6';
      ctx.fillText(`${(nyquist / 1000).toFixed(1)} kHz`, width - 64, height - 6);
    }
  };

  useEffect(() => {
    if (report?.analysis) {
      drawVisuals(report.analysis);
    }
  }, [report]);

  const inspectArrayBuffer = async (arrayBuffer, fileName, fileSize, mimeType = 'audio/wav') => {
    setIsAnalyzing(true);
    setErrorMsg('');
    setIsPlaying(false);

    try {
      const headerInfo = parseAudioHeaders(new Uint8Array(arrayBuffer), fileName, fileSize);
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        throw new Error('Your browser does not support Web Audio decoding.');
      }

      const audioCtx = new AudioCtx();
      let decoded;
      try {
        decoded = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
      } finally {
        await audioCtx.close().catch(() => {});
      }

      const channelData = decoded.getChannelData(0);
      const pcmAnalysis = analyzePcmSamples(channelData, decoded.sampleRate, headerInfo);

      if (playbackUrl) URL.revokeObjectURL(playbackUrl);
      const blobUrl = URL.createObjectURL(new Blob([arrayBuffer], { type: mimeType || 'audio/mpeg' }));
      setPlaybackUrl(blobUrl);

      setReport({
        headers: {
          ...headerInfo,
          sampleRate: headerInfo.sampleRate || decoded.sampleRate,
          channels: headerInfo.channels || decoded.numberOfChannels,
          durationSec: decoded.duration
        },
        analysis: {
          ...pcmAnalysis,
          decodedSampleRate: decoded.sampleRate
        },
        analyzedAt: new Date().toISOString()
      });
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to decode audio stream. Verify the file contains a valid audio track.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileSelected = async (file) => {
    if (!file) return;
    if (file.size > 150 * 1024 * 1024) {
      setErrorMsg('Please choose a media file under 150 MB for instant browser decoding.');
      return;
    }
    const buf = await file.arrayBuffer();
    await inspectArrayBuffer(buf, file.name, file.size, file.type);
  };

  const handleRunDemo = async (mode) => {
    const wavBuf = buildSyntheticDemoWav(mode, 44100, 2.5);
    const label = mode === 'full' ? 'reference-full-spectrum.wav' : 'simulated-16khz-transcode.wav';
    await inspectArrayBuffer(wavBuf, label, wavBuf.byteLength, 'audio/wav');
  };

  const handleTogglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleExportJson = () => {
    if (!report) return;
    const exportPayload = {
      tool: 'SonicWave Browser Audio Inspector',
      analyzedAt: report.analyzedAt,
      headers: report.headers,
      forensics: {
        peakDbfs: report.analysis.peakDbfs,
        rmsDbfs: report.analysis.rmsDbfs,
        crestFactorDb: report.analysis.crestFactorDb,
        clippedSamples: report.analysis.clippedSamples,
        frequencyCeilingHz: report.analysis.frequencyCeilingHz,
        verdict: report.analysis.verdict
      }
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(report.headers.fileName || 'audio-report').replace(/\.[^.]+$/, '')}-inspection.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isSuspiciousUpscale = report?.analysis?.verdict?.startsWith('Suspected upscaled');

  return (
    <DocsLayout activeTab="analyzer" onNavigate={onNavigate}>
      <div className="legal-header-block">
        <div className="legal-eyebrow-tag">BROWSER UTILITY &bull; 100% CLIENT-SIDE &bull; ZERO UPLOADS</div>
        <h1 className="legal-page-h1">Audio Inspector &amp; Bitrate Forensics Analyzer</h1>
        <p className="legal-effective-date">
          Verify true spectral bandwidth, spot upscaled 320 kbps MP3s, inspect ID3v2/FLAC headers, and measure clipping directly inside your browser.
        </p>
      </div>

      {/* Interactive Upload & Demo Toolbar */}
      <section className="legal-section">
        <div
          role="button"
          tabIndex={0}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer?.files?.[0];
            if (file) handleFileSelected(file);
          }}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          style={{
            border: `1px dashed ${isDragging ? 'var(--cursor-primary)' : 'var(--cursor-hairline-strong)'}`,
            backgroundColor: isDragging ? 'var(--cursor-surface-3)' : 'var(--cursor-surface-2)',
            borderRadius: 12,
            padding: '28px 24px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'border-color 150ms ease, background-color 150ms ease'
          }}
          aria-label="Drop an audio file here or click to choose a file for local browser inspection"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.flac,.m4a,.aac,.ogg,.opus,.webm,.mp4"
            style={{ display: 'none' }}
            onChange={(e) => handleFileSelected(e.target.files?.[0])}
          />
          <Upload size={24} style={{ color: 'var(--cursor-primary-text)', marginBottom: 10 }} aria-hidden="true" />
          <p style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 500, color: 'var(--cursor-ink)' }}>
            {isAnalyzing ? 'Decoding audio frames & running FFT...' : 'Drop any MP3, WAV, FLAC, M4A, or Opus file here'}
          </p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--cursor-ink-muted)' }}>
            Or click to browse local files. Audio stays on your device — processed via Web Audio API and binary byte parsing.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14, alignItems: 'center' }}>
          <span style={{ fontSize: 12.5, color: 'var(--cursor-ink-subtle)', fontFamily: 'var(--cursor-font-mono)' }}>
            Test instantly without uploading:
          </span>
          <button
            type="button"
            className="cursor-button-secondary cursor-btn-sm"
            onClick={() => handleRunDemo('full')}
            disabled={isAnalyzing}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>Load Full-Spectrum Sample (21.1 kHz)</span>
          </button>
          <button
            type="button"
            className="cursor-button-secondary cursor-btn-sm"
            onClick={() => handleRunDemo('lowpass')}
            disabled={isAnalyzing}
          >
            <Activity size={13} aria-hidden="true" />
            <span>Load 15.2 kHz Band-Limited Sample</span>
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            style={{
              marginTop: 16,
              padding: '12px 16px',
              borderRadius: 8,
              border: '1px solid var(--cursor-semantic-danger)',
              backgroundColor: 'rgba(229, 72, 77, 0.08)',
              color: 'var(--cursor-ink)',
              fontSize: 13.5
            }}
          >
            {errorMsg}
          </div>
        )}
      </section>

      {/* Inspection Results Dashboard */}
      {report && (
        <section className="legal-section" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <FileAudio size={20} style={{ color: 'var(--cursor-primary-text)' }} aria-hidden="true" />
              <div>
                <h2 style={{ margin: 0, fontSize: 18 }}>{report.headers.fileName || 'Audio Stream'}</h2>
                <span style={{ fontSize: 12.5, color: 'var(--cursor-ink-subtle)', fontFamily: 'var(--cursor-font-mono)' }}>
                  {formatBytes(report.headers.fileSize)} &bull; {formatDuration(report.headers.durationSec)} &bull; {report.headers.container}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {playbackUrl && (
                <>
                  <audio ref={audioRef} src={playbackUrl} onEnded={() => setIsPlaying(false)} />
                  <button type="button" className="cursor-button-secondary cursor-btn-sm" onClick={handleTogglePlay}>
                    {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                    <span>{isPlaying ? 'Pause' : 'Audition'}</span>
                  </button>
                </>
              )}
              <button type="button" className="cursor-button-primary cursor-btn-sm" onClick={handleExportJson}>
                <Download size={13} aria-hidden="true" />
                <span>Export JSON Report</span>
              </button>
            </div>
          </div>

          {/* Forensics Verdict Callout */}
          <div
            className="legal-callout-card"
            style={{
              borderLeftColor: isSuspiciousUpscale ? 'var(--cursor-semantic-danger)' : 'var(--cursor-primary)',
              marginBottom: 20
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              {isSuspiciousUpscale ? (
                <AlertTriangle size={16} style={{ color: 'var(--cursor-semantic-danger)' }} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={16} style={{ color: 'var(--cursor-primary-text)' }} aria-hidden="true" />
              )}
              <strong style={{ color: 'var(--cursor-ink)', fontSize: 14.5 }}>
                Spectral Bandwidth Verdict: {report.analysis.verdict}
              </strong>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cursor-ink-muted)' }}>
              Measured upper frequency energy ceiling: <strong>{(report.analysis.frequencyCeilingHz / 1000).toFixed(2)} kHz</strong> (relative to -62 dB floor).
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="legal-grid-two" style={{ marginBottom: 20 }}>
            <div className="legal-card-box">
              <h3 style={{ marginTop: 0 }}>Container &amp; Encoding Metadata</h3>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--cursor-ink-muted)' }}>
                <li><strong>Codec:</strong> {report.headers.codec}</li>
                <li><strong>Bitrate / Mode:</strong> {report.headers.bitrateKbps ? `${report.headers.bitrateKbps} kbps` : 'Variable / Container'} ({report.headers.bitrateMode || 'Standard'})</li>
                <li><strong>Sample Rate:</strong> {report.headers.sampleRate ? `${report.headers.sampleRate.toLocaleString()} Hz` : 'Unknown'}</li>
                <li><strong>Channels:</strong> {report.headers.channels || 'Unknown'} {report.headers.bitDepth ? `(${report.headers.bitDepth}-bit)` : ''}</li>
                <li><strong>Embedded Cover Art:</strong> {report.headers.hasCoverArt ? 'Detected (APIC / PICTURE)' : 'Not detected'}</li>
              </ul>
            </div>

            <div className="legal-card-box">
              <h3 style={{ marginTop: 0 }}>Dynamics &amp; Loudness Metrics</h3>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--cursor-ink-muted)' }}>
                <li><strong>Peak Level:</strong> {report.analysis.peakDbfs} dBFS</li>
                <li><strong>RMS Level:</strong> {report.analysis.rmsDbfs} dBFS</li>
                <li><strong>Crest Factor (Dynamic Range):</strong> {report.analysis.crestFactorDb} dB</li>
                <li><strong>Clipped Samples (&ge;0 dBFS):</strong> {report.analysis.clippedSamples.toLocaleString()}</li>
                <li><strong>ID3 Tags Found:</strong> {Object.keys(report.headers.tags || {}).length ? Object.entries(report.headers.tags).map(([k, v]) => `${k}: ${v}`).join(' · ') : 'None in header'}</li>
              </ul>
            </div>
          </div>

          {/* Canvases */}
          <div className="legal-card-box" style={{ marginBottom: 16 }}>
            <h3 style={{ marginTop: 0, marginBottom: 8 }}>Amplitude Waveform Envelope (Red = Clipping)</h3>
            <canvas ref={waveformCanvasRef} style={{ width: '100%', height: 110, display: 'block', borderRadius: 6, backgroundColor: 'var(--cursor-canvas-deep)' }} />
          </div>

          <div className="legal-card-box">
            <h3 style={{ marginTop: 0, marginBottom: 8 }}>Averaged FFT Frequency Spectrum (0 Hz to Nyquist)</h3>
            <canvas ref={spectrumCanvasRef} style={{ width: '100%', height: 150, display: 'block', borderRadius: 6, backgroundColor: 'var(--cursor-canvas-deep)' }} />
          </div>
        </section>
      )}

      {/* Deep Educational Content Explaining How Forensics Work */}
      <section className="legal-section">
        <h2>How Spectral Bitrate Forensics Work</h2>
        <p>
          File extensions and container bitrate headers never prove genuine audio fidelity on their own. Re-encoding a 128 kbps MP3 into a 320 kbps MP3 or an uncompressed WAV file updates the container bitrate metadata while leaving the missing high-frequency harmonics permanently absent.
        </p>
        <div className="legal-grid-two">
          <div className="legal-card-box">
            <h3>1. Psychoacoustic Low-Pass Shelves</h3>
            <p>
              Lossy encoders save bits by discarding high-frequency detail above fixed thresholds: typical 128 kbps MP3 streams apply a brick-wall cutoff near 16.0 kHz, 192 kbps extends near 18.5 kHz, and authentic 320 kbps CBR reaches roughly 20.0–20.5 kHz.
            </p>
          </div>
          <div className="legal-card-box">
            <h3>2. Crest Factor &amp; Clipping</h3>
            <p>
              Crest factor measures the gap in decibels between peak amplitude and average RMS loudness. Heavily brick-walled masters often sit below 7 dB with clipped samples, while natural acoustic or dynamic mixes typically range from 11 to 18 dB.
            </p>
          </div>
        </div>
        <p style={{ marginTop: 16 }}>
          Want to learn more about spotting fake transcodes and reading FFmpeg bitstreams? Read our full engineering deep dive:{' '}
          <a
            href="/guides/mp3-320kbps-vs-128kbps-spectral-analysis"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('guide-mp3-320kbps-vs-128kbps-spectral-analysis', '/guides/mp3-320kbps-vs-128kbps-spectral-analysis');
            }}
          >
            How to Spot Fake 320 kbps MP3s: Psychoacoustic Cutoffs &amp; Spectral Analysis &rarr;
          </a>
        </p>
      </section>
    </DocsLayout>
  );
}
