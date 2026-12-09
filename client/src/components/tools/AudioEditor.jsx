import React, { useState, useRef, useEffect } from 'react';
import DocsLayout from '../docs/DocsLayout';
import { useDocumentMetadata } from '../legal/useDocumentMetadata';
import { buildSyntheticDemoWav, formatBytes, formatDuration } from '../../utils/audioAnalyzer';
import { processPcmEdit, encodeWavFromChannels } from '../../utils/audioEditor';
import { Upload, Scissors, Play, Pause, Download, Sparkles, Sliders } from 'lucide-react';

export default function AudioEditor({ onNavigate }) {
  useDocumentMetadata({
    title: 'Browser Audio Trimmer, Fade & Peak Normalizer | SonicWave',
    description: 'Trim audio clips, apply smooth fade-in and fade-out curves, normalize peak headroom to -1.0 dBFS, and export clean PCM WAV files directly in your browser with zero uploads.',
    canonical: 'https://ytmp-3-five.vercel.app/tools/audio-editor'
  });

  const [sourceInfo, setSourceInfo] = useState(null);
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(3);
  const [fadeInSec, setFadeInSec] = useState(0.2);
  const [fadeOutSec, setFadeOutSec] = useState(0.3);
  const [targetPeak, setTargetPeak] = useState('-1.0');
  const [editedSummary, setEditedSummary] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef(null);
  const audioRef = useRef(null);
  const waveCanvasRef = useRef(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const drawWaveform = (channelData) => {
    const canvas = waveCanvasRef.current;
    if (!canvas || !channelData?.length) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 720;
    const height = 110;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const buckets = 96;
    const step = Math.max(1, Math.floor(channelData.length / buckets));
    const barW = Math.max(2, (width - 16) / buckets);
    const midY = height / 2;

    ctx.strokeStyle = 'rgba(237, 237, 237, 0.1)';
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(width, midY);
    ctx.stroke();

    for (let b = 0; b < buckets; b++) {
      const start = b * step;
      const end = Math.min(channelData.length, start + step);
      let peak = 0;
      for (let i = start; i < end; i++) {
        const a = Math.abs(channelData[i]);
        if (a > peak) peak = a;
      }
      const barH = Math.max(2, peak * (height - 16));
      ctx.fillStyle = peak >= 0.99 ? '#e5484d' : '#1ed760';
      ctx.fillRect(8 + b * barW, midY - barH / 2, Math.max(1.5, barW - 2), barH);
    }
  };

  const applyEditAndRender = (source, opts) => {
    if (!source) return;
    const result = processPcmEdit(source.channels, source.sampleRate, {
      startSec: opts.startSec,
      endSec: opts.endSec,
      fadeInSec: opts.fadeInSec,
      fadeOutSec: opts.fadeOutSec,
      targetPeakDbfs: opts.targetPeak === 'none' ? null : Number(opts.targetPeak)
    });
    const wavBuf = encodeWavFromChannels(result.editedChannels, source.sampleRate);
    const blob = new Blob([wavBuf], { type: 'audio/wav' });
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const nextUrl = URL.createObjectURL(blob);
    setPreviewUrl(nextUrl);
    setIsPlaying(false);
    setEditedSummary({
      ...result,
      wavSize: wavBuf.byteLength,
      wavBuffer: wavBuf
    });
    if (result.editedChannels[0]) {
      drawWaveform(result.editedChannels[0]);
    }
  };

  const loadBuffer = async (arrayBuffer, fileName) => {
    setIsProcessing(true);
    setErrorMsg('');
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) throw new Error('Web Audio API is unavailable in this browser.');
      const ctx = new AudioCtx();
      let decoded;
      try {
        decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
      } finally {
        await ctx.close().catch(() => {});
      }

      const channels = [];
      for (let c = 0; c < Math.min(2, decoded.numberOfChannels); c++) {
        channels.push(new Float32Array(decoded.getChannelData(c)));
      }
      const duration = +(decoded.duration).toFixed(2);
      const nextSource = {
        fileName,
        sampleRate: decoded.sampleRate,
        channels,
        durationSec: duration
      };
      setSourceInfo(nextSource);
      setStartSec(0);
      setEndSec(duration);
      applyEditAndRender(nextSource, {
        startSec: 0,
        endSec: duration,
        fadeInSec,
        fadeOutSec,
        targetPeak
      });
    } catch (err) {
      setErrorMsg(err?.message || 'Could not decode this audio file.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = async (file) => {
    if (!file) return;
    if (file.size > 120 * 1024 * 1024) {
      setErrorMsg('Please select a file under 120 MB for instant browser editing.');
      return;
    }
    await loadBuffer(await file.arrayBuffer(), file.name);
  };

  const handleLoadSample = async () => {
    const sampleBuf = buildSyntheticDemoWav('full', 44100, 3.0);
    await loadBuffer(sampleBuf, 'demo-master-sample.wav');
  };

  useEffect(() => {
    if (sourceInfo) {
      applyEditAndRender(sourceInfo, { startSec, endSec, fadeInSec, fadeOutSec, targetPeak });
    }
  }, [startSec, endSec, fadeInSec, fadeOutSec, targetPeak]);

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

  const handleDownloadWav = () => {
    if (!editedSummary?.wavBuffer || !sourceInfo) return;
    const blob = new Blob([editedSummary.wavBuffer], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${sourceInfo.fileName.replace(/\.[^.]+$/, '')}-edited.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <DocsLayout activeTab="editor" onNavigate={onNavigate}>
      <div className="legal-header-block">
        <div className="legal-eyebrow-tag">BROWSER AUDIO EDITOR &bull; CLIENT-SIDE PCM PROCESSING &bull; ZERO UPLOADS</div>
        <h1 className="legal-page-h1">Audio Trimmer, Fade &amp; Peak Normalizer</h1>
        <p className="legal-effective-date">
          Trim start/end timestamps, apply smooth fade envelopes, normalize peak headroom, and export 16-bit PCM WAV directly in your browser.
        </p>
      </div>

      <section className="legal-section">
        <div
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          style={{
            border: '1px dashed var(--cursor-hairline-strong)',
            backgroundColor: 'var(--cursor-surface-2)',
            borderRadius: 12,
            padding: '26px 24px',
            textAlign: 'center',
            cursor: 'pointer'
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.flac,.m4a,.aac,.ogg,.opus,.webm"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <Upload size={22} style={{ color: 'var(--cursor-primary-text)', marginBottom: 8 }} aria-hidden="true" />
          <p style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 500, color: 'var(--cursor-ink)' }}>
            {isProcessing ? 'Decoding audio into PCM workspace...' : 'Select an MP3, WAV, FLAC, M4A, or Opus file to edit'}
          </p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--cursor-ink-muted)' }}>
            All trimming, fade curves, and peak normalization execute locally inside your browser tab.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14, alignItems: 'center' }}>
          <button type="button" className="cursor-button-secondary cursor-btn-sm" onClick={handleLoadSample} disabled={isProcessing}>
            <Sparkles size={13} aria-hidden="true" />
            <span>Load 3.0s Reference Tone Sample</span>
          </button>
        </div>

        {errorMsg && (
          <div role="alert" style={{ marginTop: 14, padding: '10px 14px', borderRadius: 8, border: '1px solid var(--cursor-semantic-danger)', color: 'var(--cursor-ink)', fontSize: 13.5 }}>
            {errorMsg}
          </div>
        )}
      </section>

      {sourceInfo && editedSummary && (
        <section className="legal-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Scissors size={18} style={{ color: 'var(--cursor-primary-text)' }} aria-hidden="true" />
              <div>
                <h2 style={{ margin: 0, fontSize: 18 }}>{sourceInfo.fileName}</h2>
                <span style={{ fontSize: 12.5, color: 'var(--cursor-ink-subtle)', fontFamily: 'var(--cursor-font-mono)' }}>
                  Output: {formatDuration(editedSummary.durationSec)} &bull; {sourceInfo.sampleRate} Hz &bull; {formatBytes(editedSummary.wavSize)}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {previewUrl && (
                <>
                  <audio ref={audioRef} src={previewUrl} onEnded={() => setIsPlaying(false)} />
                  <button type="button" className="cursor-button-secondary cursor-btn-sm" onClick={handleTogglePlay}>
                    {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                    <span>{isPlaying ? 'Pause Edited' : 'Audition Edited'}</span>
                  </button>
                </>
              )}
              <button type="button" className="cursor-button-primary cursor-btn-sm" onClick={handleDownloadWav}>
                <Download size={13} aria-hidden="true" />
                <span>Export Edited WAV</span>
              </button>
            </div>
          </div>

          <div className="legal-grid-two" style={{ marginBottom: 20 }}>
            <div className="legal-card-box">
              <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sliders size={14} aria-hidden="true" /> Trim &amp; Fade Controls
              </h3>
              <label style={{ display: 'block', fontSize: 13, marginBottom: 10, color: 'var(--cursor-ink-muted)' }}>
                Start Time: <strong style={{ color: 'var(--cursor-ink)' }}>{startSec.toFixed(2)}s</strong>
                <input
                  type="range"
                  min={0}
                  max={Math.max(0.1, sourceInfo.durationSec - 0.1)}
                  step={0.05}
                  value={startSec}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setStartSec(next);
                    if (endSec <= next + 0.05) setEndSec(Math.min(sourceInfo.durationSec, next + 0.1));
                  }}
                  style={{ width: '100%' }}
                />
              </label>

              <label style={{ display: 'block', fontSize: 13, marginBottom: 10, color: 'var(--cursor-ink-muted)' }}>
                End Time: <strong style={{ color: 'var(--cursor-ink)' }}>{endSec.toFixed(2)}s</strong>
                <input
                  type="range"
                  min={Math.min(sourceInfo.durationSec, startSec + 0.05)}
                  max={sourceInfo.durationSec}
                  step={0.05}
                  value={endSec}
                  onChange={(e) => setEndSec(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <label style={{ fontSize: 13, color: 'var(--cursor-ink-muted)' }}>
                  Fade In (s)
                  <input
                    type="number"
                    min={0}
                    max={5}
                    step={0.1}
                    value={fadeInSec}
                    onChange={(e) => setFadeInSec(Math.max(0, Number(e.target.value) || 0))}
                    style={{ width: '100%', marginTop: 4, padding: '6px 8px', borderRadius: 6, border: '1px solid var(--cursor-hairline-strong)', backgroundColor: 'var(--cursor-canvas-deep)', color: 'var(--cursor-ink)' }}
                  />
                </label>
                <label style={{ fontSize: 13, color: 'var(--cursor-ink-muted)' }}>
                  Fade Out (s)
                  <input
                    type="number"
                    min={0}
                    max={5}
                    step={0.1}
                    value={fadeOutSec}
                    onChange={(e) => setFadeOutSec(Math.max(0, Number(e.target.value) || 0))}
                    style={{ width: '100%', marginTop: 4, padding: '6px 8px', borderRadius: 6, border: '1px solid var(--cursor-hairline-strong)', backgroundColor: 'var(--cursor-canvas-deep)', color: 'var(--cursor-ink)' }}
                  />
                </label>
              </div>
            </div>

            <div className="legal-card-box">
              <h3 style={{ marginTop: 0 }}>Peak Headroom &amp; Output Metrics</h3>
              <label style={{ display: 'block', fontSize: 13, marginBottom: 12, color: 'var(--cursor-ink-muted)' }}>
                Peak Normalization Target
                <select
                  value={targetPeak}
                  onChange={(e) => setTargetPeak(e.target.value)}
                  style={{ width: '100%', marginTop: 6, padding: '8px 10px', borderRadius: 6, border: '1px solid var(--cursor-hairline-strong)', backgroundColor: 'var(--cursor-canvas-deep)', color: 'var(--cursor-ink)' }}
                >
                  <option value="-1.0">-1.0 dBFS (Recommended for MP3/AAC encoding headroom)</option>
                  <option value="-0.3">-0.3 dBFS (Maximum commercial loudness ceiling)</option>
                  <option value="-3.0">-3.0 dBFS (Conservative mastering headroom)</option>
                  <option value="none">Original Gain (No normalization)</option>
                </select>
              </label>

              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--cursor-ink-muted)' }}>
                <li><strong>Edited Peak:</strong> {editedSummary.peakDbfs} dBFS</li>
                <li><strong>Edited RMS:</strong> {editedSummary.rmsDbfs} dBFS</li>
                <li><strong>Gain Applied:</strong> {editedSummary.appliedGainDb >= 0 ? `+${editedSummary.appliedGainDb}` : editedSummary.appliedGainDb} dB</li>
                <li><strong>Channels:</strong> {sourceInfo.channels.length === 2 ? 'Stereo (2 ch)' : 'Mono (1 ch)'}</li>
              </ul>
            </div>
          </div>

          <div className="legal-card-box">
            <h3 style={{ marginTop: 0, marginBottom: 8 }}>Processed Output Waveform Preview</h3>
            <canvas ref={waveCanvasRef} style={{ width: '100%', height: 110, display: 'block', borderRadius: 6, backgroundColor: 'var(--cursor-canvas-deep)' }} />
          </div>
        </section>
      )}

      <section className="legal-section">
        <h2>Why -1.0 dBFS True-Peak Headroom Matters</h2>
        <p>
          Audio files normalized right up to <code>0.0 dBFS</code> frequently suffer inter-sample clipping when decoded by consumer DACs or re-encoded into lossy MP3/AAC streams. Leaving <code>-1.0 dBFS</code> headroom prevents harsh distortion while preserving full dynamic punch.
        </p>
      </section>
    </DocsLayout>
  );
}
