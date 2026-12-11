import React, { useEffect } from 'react';
import { Download, Sparkles, X, ArrowUpRight } from 'lucide-react';

export default function AppUpdateModal({ isOpen, onClose, updateInfo }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !updateInfo) return null;

  const isMac = typeof navigator !== 'undefined' && /macintosh|mac os x/i.test(navigator.userAgent);
  const downloads = updateInfo.downloads || {};
  const zipUrl = isMac
    ? (downloads.macZip || 'https://sonicwave.js.org/SonicWave-v1.0.0-macOS.zip')
    : (downloads.windowsZip || 'https://sonicwave.js.org/SonicWave-v1.0.0-Windows.zip');
  const installerUrl = downloads.windowsInstaller || 'https://sonicwave.js.org/SonicWave-Custom-Installer.exe';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-update-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1200,
        background: 'rgba(0, 0, 0, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overscrollBehavior: 'contain'
      }}
    >
      <div
        className="spotify-card"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '24px',
          position: 'relative',
          border: '1px solid rgba(30, 215, 96, 0.35)',
          boxShadow: '0 24px 48px rgba(0, 0, 0, 0.6)'
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close update dialog"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          <X size={16} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(30, 215, 96, 0.14)',
              border: '1px solid rgba(30, 215, 96, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--spotify-green)'
            }}
          >
            <Sparkles size={18} />
          </div>
          <div>
            <h2 id="app-update-modal-title" style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#fff' }}>
              SonicWave Update Available
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--text-subdued)' }}>
              v{updateInfo.currentVersion} → <span style={{ color: 'var(--spotify-green)', fontWeight: 700 }}>v{updateInfo.latestVersion}</span>
            </p>
          </div>
        </div>

        <p style={{ fontSize: '13px', lineHeight: 1.55, color: 'var(--text-base)', margin: '0 0 18px' }}>
          {updateInfo.releaseNotes || 'A new version of SonicWave is ready with the latest platform fixes and engine improvements.'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a
            href={zipUrl}
            download
            className="btn-spotify-green"
            style={{
              width: '100%',
              justifyContent: 'center',
              textDecoration: 'none',
              padding: '11px 16px',
              fontSize: '13px',
              fontWeight: 700
            }}
          >
            <Download size={16} />
            <span>Download Update ({isMac ? 'macOS .zip' : 'Windows .zip'})</span>
          </a>

          {!isMac && (
            <a
              href={installerUrl}
              download
              className="btn-dark-pill"
              style={{
                width: '100%',
                justifyContent: 'center',
                textDecoration: 'none',
                padding: '9px 14px',
                fontSize: '12px'
              }}
            >
              <ArrowUpRight size={14} />
              <span>Or Download Windows Installer (.exe)</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="btn-dark-pill"
            style={{
              width: '100%',
              justifyContent: 'center',
              padding: '8px 14px',
              fontSize: '12px',
              opacity: 0.8
            }}
          >
            Remind Me Later
          </button>
        </div>
      </div>
    </div>
  );
}
