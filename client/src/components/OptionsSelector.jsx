import React from 'react';
import { Sliders, Music, Video, Sparkles, Monitor, Zap, Info, VolumeX, Image as ImageIcon } from 'lucide-react';

const BITRATES = [
  { value: '320k', label: '320 kbps', badge: 'Ultra HQ', desc: 'Studio grade sound' },
  { value: '256k', label: '256 kbps', badge: 'High', desc: 'Crisp & clear' },
  { value: '192k', label: '192 kbps', badge: 'Standard', desc: 'Balanced file size' },
  { value: '128k', label: '128 kbps', badge: 'Light', desc: 'Fastest download' }
];

const RESOLUTIONS = [
  { value: '1080p', label: '1080p Full HD', badge: 'FHD', desc: 'Crisp 1080p high definition' },
  { value: '720p', label: '720p HD', badge: 'HD', desc: 'Standard high definition' },
  { value: '480p', label: '480p SD', badge: 'SD', desc: 'Compact file size' },
  { value: 'best', label: 'Best Quality', badge: 'Max', desc: 'Highest available stream' }
];

const FORMATS = [
  { value: 'mp3', label: 'MP3', isVideo: false, speedBadge: 'Multi-Core' },
  { value: 'mp4', label: 'MP4 (Video)', isVideo: true, speedBadge: 'Direct Stream Copy' },
  { value: 'm4a', label: 'M4A (AAC)', isVideo: false, speedBadge: 'Fast Stream Copy' },
  { value: 'wav', label: 'WAV', isVideo: false },
  { value: 'flac', label: 'FLAC', isVideo: false }
];

export default function OptionsSelector({
  bitrate,
  setBitrate,
  format,
  setFormat,
  isConverting,
  videoInfo,
  turbo = true,
  setTurbo,
  activeSlideIndex = 0,
  setActiveSlideIndex,
  trimStart = '',
  setTrimStart,
  trimEnd = '',
  setTrimEnd,
  normalizeAudio = false,
  setNormalizeAudio,
  sponsorBlock = false,
  setSponsorBlock
}) {
  const isVideo = format === 'mp4';
  const isLossless = format === 'wav' || format === 'flac';
  const isCover = format === 'cover';
  const isUltraLong = videoInfo && (videoInfo.isUltraLong || (videoInfo.duration && videoInfo.duration >= 7200));

  const presets = videoInfo?.presets || videoInfo?.tailoredOptions?.presets || [];
  const tailoredOptions = videoInfo?.tailoredOptions;

  const handlePresetClick = (preset) => {
    if (preset.format === 'cover') {
      setFormat('cover');
      setBitrate('original');
    } else {
      handleFormatChange(preset.format);
      if (preset.quality) {
        setBitrate(preset.quality);
      }
    }
  };

  const handleFormatChange = (newFormat) => {
    setFormat(newFormat);
    if (newFormat === 'mp4') {
      if (!['1080p', '720p', '480p', 'best'].includes(bitrate)) {
        setBitrate('1080p');
      }
    } else if (newFormat === 'wav' || newFormat === 'flac') {
      setBitrate('best');
    } else if (newFormat === 'cover' || newFormat === 'zip' || newFormat === 'jpg' || newFormat === 'png') {
      setBitrate('original');
    } else {
      if (!['320k', '256k', '192k', '128k'].includes(bitrate)) {
        setBitrate('320k');
      }
    }
  };

  return (
    <div className="selectors-wrapper">
      {/* Silent Media Notice */}
      {videoInfo?.hasAudio === false && (
        <div style={{ background: 'rgba(234, 179, 8, 0.1)', border: '1px solid rgba(234, 179, 8, 0.3)', borderRadius: '10px', padding: '10px 14px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#facc15' }}>
          <VolumeX size={15} style={{ flexShrink: 0 }} />
          <span>
            <strong>Silent Media Detected:</strong> This post has no audio stream. <strong>MP4 (Video)</strong> or <strong>Cover/Photo</strong> is recommended.
          </span>
        </div>
      )}

      {/* 1-Click Tailored Social Media Presets */}
      {presets.length > 0 && (
        <div className="tailored-presets-section">
          <div className="tailored-presets-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} style={{ color: tailoredOptions?.appColor || 'var(--spotify-green)' }} />
              <span className="tailored-presets-title">
                {tailoredOptions?.headline || 'Tailored Download Presets'}
              </span>
            </div>
            {tailoredOptions?.subhead && (
              <span className="tailored-presets-subhead">{tailoredOptions.subhead}</span>
            )}
          </div>
          <div className="tailored-presets-grid">
            {presets.map((preset) => {
              const isPresetActive =
                format === preset.format && (preset.format === 'cover' || bitrate === preset.quality);
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`tailored-preset-card ${isPresetActive ? 'active' : ''}`}
                  onClick={() => handlePresetClick(preset)}
                  disabled={isConverting}
                >
                  <div className="preset-card-top">
                    <span
                      className="preset-badge"
                      style={{
                        backgroundColor: isPresetActive
                          ? tailoredOptions?.appColor || 'var(--spotify-green)'
                          : 'rgba(255, 255, 255, 0.08)',
                        color: isPresetActive ? '#000000' : 'var(--text-subdued)'
                      }}
                    >
                      {preset.badge}
                    </span>
                    {preset.recommended && <span className="preset-recommended-tag">Best Pick</span>}
                  </div>
                  <div className="preset-card-title">{preset.label}</div>
                  <div className="preset-card-desc">{preset.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 100h+ Ultra-Speed Engine Banner */}
      <div className="turbo-engine-card">
        <div className="turbo-header">
          <div className="turbo-pill-active">
            <Zap size={13} />
            <span>100H+ Turbo Engine Active</span>
          </div>
          <div className="turbo-specs">
            <span>⚡ 16x Parallel Streams</span>
            <span>•</span>
            <span>16MB Buffer</span>
            <span>•</span>
            <span>Zero-Reencode Copy</span>
          </div>
        </div>
        {isUltraLong && (
          <div className="ultra-long-notice">
            <Info size={16} style={{ color: 'var(--spotify-green)', flexShrink: 0 }} />
            <div>
              <strong style={{ color: 'var(--text-white)' }}>Ultra-Long Media Detected ({videoInfo.durationFormatted}):</strong>
              <p style={{ marginTop: '2px', color: 'var(--text-subdued)' }}>
                16-connection parallel chunk downloading is active. For ultra-fast extraction on long media, selecting <strong>M4A (AAC)</strong> or <strong>MP4</strong> copies native streams directly with zero CPU transcoding delay!
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="selectors-grid">
        {/* Format Selector */}
        <div className="selector-group">
          <label className="selector-label">
            {videoInfo?.isPhoto ? <ImageIcon size={14} style={{ color: 'var(--spotify-green)' }} /> : (isVideo ? <Video size={14} style={{ color: 'var(--spotify-green)' }} /> : <Music size={14} />)}
            <span>Target Output Format</span>
          </label>
          <div className="pills-container">
            {videoInfo?.isPhoto ? (
              (videoInfo.isCarousel
                ? [
                    { value: 'zip', label: `ZIP Archive (${videoInfo.photos?.length || videoInfo.itemCount || 'All'} Photos)`, speedBadge: 'All Slides' },
                    { value: 'jpg', label: `Slide #${activeSlideIndex + 1} (.JPG)`, speedBadge: `Slide ${activeSlideIndex + 1}` },
                    { value: 'png', label: `Slide #${activeSlideIndex + 1} (.PNG)` }
                  ]
                : [
                    { value: 'jpg', label: 'Original Photo (.JPG)', speedBadge: 'Full Res' },
                    { value: 'png', label: 'Lossless Photo (.PNG)', speedBadge: 'Lossless' }
                  ]
              ).map((f) => (
                <button
                  key={f.value}
                  type="button"
                  id={`format-${f.value}`}
                  className={`spotify-pill-btn ${format === f.value ? 'active' : ''}`}
                  onClick={() => handleFormatChange(f.value)}
                  disabled={isConverting}
                >
                  <ImageIcon size={13} style={{ marginRight: 4 }} />
                  <span>{f.label}</span>
                  {f.speedBadge && (
                    <span className="badge-tag-small">
                      {f.speedBadge}
                    </span>
                  )}
                </button>
              ))
            ) : (
              FORMATS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  id={`format-${f.value}`}
                  className={`spotify-pill-btn ${format === f.value ? 'active' : ''}`}
                  onClick={() => handleFormatChange(f.value)}
                  disabled={isConverting}
                >
                  {f.isVideo ? (
                    <Video size={13} style={{ marginRight: 2 }} />
                  ) : (
                    <Music size={13} style={{ marginRight: 2 }} />
                  )}
                  <span>{f.label}</span>
                  {f.value === 'm4a' && (
                    <span className="badge-tag-small">
                      ⚡ &lt;5m
                    </span>
                  )}
                  {f.value === 'mp4' && (
                    <span className="badge-tag-small">
                      Video
                    </span>
                  )}
                </button>
              ))
            )}
          </div>

          {/* Carousel Slide Quick Picker */}
          {videoInfo?.isCarousel && Array.isArray(videoInfo.photos) && videoInfo.photos.length > 1 && (
            <div style={{ marginTop: '12px', width: '100%' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-subdued)', fontWeight: 600, display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                Select Photo to Download:
              </span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`spotify-pill-btn ${format === 'zip' ? 'active' : ''}`}
                  onClick={() => handleFormatChange('zip')}
                  disabled={isConverting}
                  style={{ fontSize: '11.5px', padding: '5px 12px' }}
                >
                  <span>All ({videoInfo.photos.length} Photos .ZIP)</span>
                </button>
                {videoInfo.photos.map((item, idx) => (
                  <button
                    key={item.index || idx}
                    type="button"
                    className={`spotify-pill-btn ${format !== 'zip' && activeSlideIndex === idx ? 'active' : ''}`}
                    onClick={() => {
                      if (setActiveSlideIndex) setActiveSlideIndex(idx);
                      if (format === 'zip') handleFormatChange('jpg');
                    }}
                    disabled={isConverting}
                    style={{ fontSize: '11.5px', padding: '5px 12px' }}
                  >
                    <span>Slide #{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quality / Resolution Selector */}
        <div className="selector-group">
          <label className="selector-label">
            {videoInfo?.isPhoto ? <Sparkles size={14} style={{ color: 'var(--spotify-green)' }} /> : (isVideo ? <Monitor size={14} style={{ color: 'var(--spotify-green)' }} /> : <Sliders size={14} />)}
            <span>{videoInfo?.isPhoto ? 'Photo Resolution Quality' : (isVideo ? 'Video Resolution' : (isLossless ? 'Audio Quality' : 'Audio Bitrate Quality'))}</span>
          </label>
          <div className="pills-container">
            {videoInfo?.isPhoto ? (
              <div
                className="spotify-pill-btn active"
                style={{ cursor: 'default', background: 'rgba(30, 215, 96, 0.12)', borderColor: 'var(--spotify-green)', color: 'var(--spotify-green)' }}
              >
                <Sparkles size={12} style={{ display: 'inline', marginRight: 4 }} />
                <span>Original Source Resolution &bull; Direct Uncompressed Stream</span>
              </div>
            ) : isVideo
              ? RESOLUTIONS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    id={`res-${r.value}`}
                    className={`spotify-pill-btn ${bitrate === r.value ? 'active' : ''}`}
                    onClick={() => setBitrate(r.value)}
                    disabled={isConverting}
                  >
                    <span>{r.label}</span>
                    {r.value === '1080p' && (
                      <span className="badge-tag-small">
                        <Sparkles size={10} style={{ display: 'inline', marginRight: 2 }} />
                        FHD
                      </span>
                    )}
                  </button>
                ))
              : isLossless ? (
                  <div
                    className="spotify-pill-btn active"
                    style={{ cursor: 'default', background: 'rgba(30, 215, 96, 0.12)', borderColor: 'var(--spotify-green)', color: 'var(--spotify-green)' }}
                  >
                    <Sparkles size={12} style={{ display: 'inline', marginRight: 4 }} />
                    <span>Lossless Master (Source Bitrate &bull; No Compression)</span>
                  </div>
                ) : (
                  BITRATES.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      id={`bitrate-${b.value}`}
                      className={`spotify-pill-btn ${bitrate === b.value ? 'active' : ''}`}
                      onClick={() => setBitrate(b.value)}
                      disabled={isConverting}
                    >
                      <span>{b.label}</span>
                      {b.value === '320k' && (
                        <span className="badge-tag-small">
                          <Sparkles size={10} style={{ display: 'inline', marginRight: 2 }} />
                          HQ
                        </span>
                      )}
                    </button>
                  ))
                )}
          </div>
        </div>
      </div>

      {/* Clip Trimming, Loudness Normalization & SponsorBlock Tools */}
      {!videoInfo?.isPhoto && (
        <div
          style={{
            marginTop: '14px',
            padding: '12px 14px',
            backgroundColor: 'var(--bg-base)',
            border: '1px solid var(--border-separator)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ flex: '1 1 320px', minWidth: '240px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(() => {
              const totalSec = Math.max(1, Math.round(Number(videoInfo?.duration) || 180));
              const parseSec = (val, fallback) => {
                if (val === '' || val === null || val === undefined) return fallback;
                if (typeof val === 'number') return val;
                const parts = String(val).trim().split(':').map(Number);
                if (parts.some(Number.isNaN)) return fallback;
                if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
                if (parts.length === 2) return parts[0] * 60 + parts[1];
                return parts[0];
              };
              const fmtSec = (s) => {
                const sec = Math.max(0, Math.round(s));
                const h = Math.floor(sec / 3600);
                const m = Math.floor((sec % 3600) / 60);
                const r = sec % 60;
                return h > 0
                  ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
                  : `${m}:${String(r).padStart(2, '0')}`;
              };

              const startSec = Math.max(0, Math.min(totalSec - 1, parseSec(trimStart, 0)));
              const endSec = Math.max(startSec + 1, Math.min(totalSec, parseSec(trimEnd, totalSec)));
              const startPct = (startSec / totalSec) * 100;
              const endPct = (endSec / totalSec) * 100;
              const isTrimmed = Boolean(trimStart || trimEnd);

              const updateRange = (nextStart, nextEnd) => {
                const clampedStart = Math.max(0, Math.min(nextEnd - 1, Math.round(nextStart)));
                const clampedEnd = Math.min(totalSec, Math.max(clampedStart + 1, Math.round(nextEnd)));
                if (clampedStart === 0 && clampedEnd === totalSec) {
                  setTrimStart && setTrimStart('');
                  setTrimEnd && setTrimEnd('');
                } else {
                  setTrimStart && setTrimStart(fmtSec(clampedStart));
                  setTrimEnd && setTrimEnd(fmtSec(clampedEnd));
                }
              };

              const startDrag = (which) => (e) => {
                if (isConverting) return;
                e.preventDefault();
                const track = e.currentTarget.parentElement;
                if (!track) return;
                const rect = track.getBoundingClientRect();
                const onMove = (moveEvent) => {
                  const ratio = Math.max(0, Math.min(1, (moveEvent.clientX - rect.left) / rect.width));
                  const sec = Math.round(ratio * totalSec);
                  if (which === 'start') updateRange(sec, endSec);
                  else updateRange(startSec, sec);
                };
                const onUp = () => {
                  window.removeEventListener('pointermove', onMove);
                  window.removeEventListener('pointerup', onUp);
                };
                window.addEventListener('pointermove', onMove);
                window.addEventListener('pointerup', onUp);
              };

              return (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-subdued)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                      Clip Trim:
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: isTrimmed ? 'var(--spotify-green)' : 'var(--text-secondary)' }}>
                        {fmtSec(startSec)} &ndash; {fmtSec(endSec)}
                      </span>
                      {isTrimmed && (
                        <button
                          type="button"
                          onClick={() => { setTrimStart && setTrimStart(''); setTrimEnd && setTrimEnd(''); }}
                          disabled={isConverting}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-muted)',
                            fontSize: '11px',
                            cursor: 'pointer',
                            padding: 0,
                            textDecoration: 'underline'
                          }}
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Visual Ruler Timeline Scrubber */}
                  <div
                    style={{
                      position: 'relative',
                      height: '30px',
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '6px',
                      userSelect: 'none',
                      touchAction: 'none',
                      opacity: isConverting ? 0.55 : 1
                    }}
                  >
                    {/* Selected Region Highlight */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: `${startPct}%`,
                        width: `${Math.max(0, endPct - startPct)}%`,
                        backgroundColor: 'rgba(30, 215, 96, 0.16)',
                        borderRadius: '5px',
                        pointerEvents: 'none'
                      }}
                    />

                    {/* Ruler Tick Marks */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: '0 8px',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        paddingBottom: '4px',
                        pointerEvents: 'none'
                      }}
                    >
                      {Array.from({ length: 25 }).map((_, i) => (
                        <span
                          key={i}
                          style={{
                            width: '1.5px',
                            height: i % 4 === 0 ? '14px' : i % 2 === 0 ? '9px' : '6px',
                            borderRadius: '1px',
                            backgroundColor: 'rgba(255, 255, 255, 0.25)'
                          }}
                        />
                      ))}
                    </div>

                    {/* Start Handle */}
                    <div
                      role="slider"
                      tabIndex={isConverting ? -1 : 0}
                      aria-label="Clip trim start"
                      aria-valuemin={0}
                      aria-valuemax={endSec - 1}
                      aria-valuenow={startSec}
                      onPointerDown={startDrag('start')}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft') updateRange(startSec - 1, endSec);
                        if (e.key === 'ArrowRight') updateRange(startSec + 1, endSec);
                      }}
                      style={{
                        position: 'absolute',
                        top: '-4px',
                        bottom: '-4px',
                        left: `${startPct}%`,
                        transform: 'translateX(-50%)',
                        width: '10px',
                        borderRadius: '4px',
                        backgroundColor: 'var(--spotify-green)',
                        border: '1.5px solid #0b0b0b',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                        cursor: isConverting ? 'not-allowed' : 'ew-resize',
                        zIndex: 2
                      }}
                    />

                    {/* End Handle */}
                    <div
                      role="slider"
                      tabIndex={isConverting ? -1 : 0}
                      aria-label="Clip trim end"
                      aria-valuemin={startSec + 1}
                      aria-valuemax={totalSec}
                      aria-valuenow={endSec}
                      onPointerDown={startDrag('end')}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft') updateRange(startSec, endSec - 1);
                        if (e.key === 'ArrowRight') updateRange(startSec, endSec + 1);
                      }}
                      style={{
                        position: 'absolute',
                        top: '-4px',
                        bottom: '-4px',
                        left: `${endPct}%`,
                        transform: 'translateX(-50%)',
                        width: '10px',
                        borderRadius: '4px',
                        backgroundColor: 'var(--spotify-green)',
                        border: '1.5px solid #0b0b0b',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                        cursor: isConverting ? 'not-allowed' : 'ew-resize',
                        zIndex: 2
                      }}
                    />
                  </div>
                </>
              );
            })()}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {!isVideo && setNormalizeAudio && (
              <button
                type="button"
                className={`history-filter-pill ${normalizeAudio ? 'active' : ''}`}
                onClick={() => setNormalizeAudio(!normalizeAudio)}
                disabled={isConverting}
                aria-pressed={normalizeAudio}
                title="Normalize exported audio loudness to -14 LUFS via FFmpeg loudnorm"
              >
                Normalize Audio (-14 LUFS)
              </button>
            )}

            {videoInfo?.platformId === 'youtube' && setSponsorBlock && (
              <button
                type="button"
                className={`history-filter-pill ${sponsorBlock ? 'active' : ''}`}
                onClick={() => setSponsorBlock(!sponsorBlock)}
                disabled={isConverting}
                aria-pressed={sponsorBlock}
                title="Automatically remove sponsored segments via SponsorBlock"
              >
                Skip Sponsors
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
