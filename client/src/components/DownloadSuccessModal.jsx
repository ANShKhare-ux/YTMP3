import React, { useEffect, useRef } from 'react';
import {
  CheckCircle2,
  Download,
  HelpCircle,
  ShieldCheck,
  X,
  ArrowRight
} from 'lucide-react';
import { resolveReleaseAssetUrl } from '../utils/releaseAssets';
import { PACKAGE_SPECS } from '../utils/packageSpecs';

/**
 * Shared programmatic binary download helper supporting optional CDN mirrors
 * via `VITE_RELEASE_CDN_URL` with local `/filename` fallback.
 */
function triggerBinaryDownload(filename) {
  const link = document.createElement('a');
  link.href = resolveReleaseAssetUrl(filename);
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    try {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    } catch {}
  }, 500);
}

/**
 * Programmatically triggers the download of the Windows standalone installer executable.
 */
export function triggerExeDownload() {
  triggerBinaryDownload('SonicWave-Custom-Installer.exe');
}

/**
 * Programmatically triggers the download of the Windows zip distribution.
 */
export function triggerZipDownload() {
  triggerBinaryDownload('SonicWave-v1.0.0-Windows.zip');
}

/**
 * Programmatically triggers the download of the macOS zip distribution.
 */
export function triggerMacZipDownload() {
  triggerBinaryDownload('SonicWave-v1.0.0-macOS.zip');
}

/**
 * Programmatically triggers the download of the Android standalone APK package.
 */
export function triggerApkDownload() {
  triggerBinaryDownload('SonicWave.apk');
}

export function fireCelebrationConfetti() {
  // No-op: keep downloads calm without screen-wide confetti bursts.
}

export default function DownloadSuccessModal({
  isOpen,
  onClose,
  onNavigate,
  downloadType = 'exe',
  onSwitchType
}) {
  const modalRef = useRef(null);
  const isExe = downloadType === 'exe';
  const isMac = downloadType === 'mac';
  const isApk = downloadType === 'apk';

  // Keyboard navigation & body scroll locking
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    if (modalRef.current) {
      modalRef.current.focus();
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="cursor-modal-backdrop cursor-success-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-success-title"
    >
      <div
        className="cursor-modal-window cursor-success-modal-window"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
        ref={modalRef}
      >
        {/* Modal Header */}
        <div className="cursor-modal-header cursor-success-modal-header">
          <div className="cursor-success-header-top">
            <div className="cursor-success-icon-badge" aria-hidden="true">
              <CheckCircle2 size={26} className="cursor-success-check-icon" />
            </div>
            <div className="cursor-success-header-text">
              <span className="cursor-success-kicker">
                {isApk
                  ? 'Android 8.0+ · On-device engine · APK'
                  : isMac
                  ? 'macOS · Apple Silicon & Intel · Portable'
                  : isExe
                  ? 'Windows 64-bit · Native installer'
                  : 'Windows 64-bit · Portable package'}
              </span>
              <h2 id="download-success-title" className="cursor-success-title">
                Download Started!
              </h2>
              <p className="cursor-success-subtitle">
                {isApk
                  ? 'SonicWave for Android (.apk) is downloading directly to your device.'
                  : isMac
                  ? 'SonicWave for macOS (.zip) is downloading to your Downloads folder.'
                  : isExe
                  ? 'SonicWave Custom Installer (.exe) is downloading to your Downloads folder.'
                  : 'SonicWave Portable ZIP (.zip) is downloading to your Downloads folder.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="cursor-close-btn cursor-success-close-btn"
            onClick={onClose}
            aria-label="Close download success dialog"
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="cursor-modal-body cursor-success-modal-body">
          {/* File Card Pill */}
          <div className="cursor-success-file-card">
            <div className="cursor-success-file-left">
              <div className="cursor-success-file-icon" aria-hidden="true">
                <Download size={16} />
              </div>
              <div className="cursor-success-file-info">
                <span className="cursor-success-filename">
                  {isApk
                    ? PACKAGE_SPECS.androidApk.filename
                    : isMac
                    ? PACKAGE_SPECS.macZip.filename
                    : isExe
                    ? PACKAGE_SPECS.windowsExe.filename
                    : PACKAGE_SPECS.windowsZip.filename}
                </span>
                <span className="cursor-success-filemeta">
                  {isApk
                    ? `${PACKAGE_SPECS.androidApk.sizeLabel} \u2022 ${PACKAGE_SPECS.androidApk.subtitle}`
                    : isMac
                    ? `${PACKAGE_SPECS.macZip.sizeLabel} \u2022 ${PACKAGE_SPECS.macZip.subtitle}`
                    : isExe
                    ? `${PACKAGE_SPECS.windowsExe.sizeLabel} \u2022 ${PACKAGE_SPECS.windowsExe.subtitle}`
                    : `${PACKAGE_SPECS.windowsZip.sizeLabel} \u2022 ${PACKAGE_SPECS.windowsZip.subtitle}`}
                </span>
              </div>
            </div>
            <div className="cursor-success-file-badge">
              <span className="cursor-pulse-dot" aria-hidden="true" />
              <span>Downloading</span>
            </div>
          </div>

          {/* Alternative download switch row */}
          <div style={{ marginTop: '4px', fontSize: '13px', color: 'var(--cursor-ink-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--cursor-surface-2)', borderRadius: '8px', border: '1px solid var(--cursor-hairline)' }}>
            {isApk ? (
              <span>
                Looking for the desktop version instead?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-primary-text)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('exe');
                    triggerExeDownload();
                  }}
                >
                  Download Windows (.exe)
                </button>
                {' '}&bull;{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-ink)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('mac');
                    triggerMacZipDownload();
                  }}
                >
                  macOS (.zip)
                </button>
              </span>
            ) : isMac ? (
              <span>
                Need the Windows or Android version instead?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-primary-text)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('exe');
                    triggerExeDownload();
                  }}
                >
                  Windows (.exe)
                </button>
                {' '}&bull;{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-ink)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('apk');
                    triggerApkDownload();
                  }}
                >
                  Android (.apk)
                </button>
              </span>
            ) : isExe ? (
              <span>
                Looking for Android or portable zip?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-primary-text)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('apk');
                    triggerApkDownload();
                  }}
                >
                  Download Android APK
                </button>
                {' '}&bull;{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-ink)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('zip');
                    triggerZipDownload();
                  }}
                >
                  Portable ZIP
                </button>
              </span>
            ) : (
              <span>
                Want the native desktop or Android app?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-primary-text)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('exe');
                    triggerExeDownload();
                  }}
                >
                  Windows Installer (.exe)
                </button>
                {' '}&bull;{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--cursor-ink)', fontWeight: 500, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
                  onClick={() => {
                    if (onSwitchType) onSwitchType('apk');
                    triggerApkDownload();
                  }}
                >
                  Android APK
                </button>
              </span>
            )}
          </div>

          {/* OS Security Notice */}
          <div className="cursor-success-smartscreen-tip">
            <ShieldCheck size={16} strokeWidth={1.5} className="cursor-smartscreen-shield" aria-hidden="true" />
            <div className="cursor-smartscreen-text">
              {isApk ? (
                <>
                  <strong>Android Play Protect notice:</strong> If Android displays &ldquo;Unrecognized app&rdquo; or blocks installation, tap <strong>More details</strong> &rarr; <strong>Install anyway</strong>. The SonicWave mobile app executes locally with zero in-app ads or cloud uploads.
                </>
              ) : isMac ? (
                <>
                  <strong>macOS Gatekeeper notice:</strong> If macOS displays &ldquo;Unidentified Developer&rdquo;, right-click <code>start.sh</code> and select <strong>Open</strong>, or run <code>chmod +x start.sh</code> in Terminal.
                </>
              ) : (
                <>
                  <strong>Windows Defender notice:</strong> If Windows prompts &ldquo;Windows protected your PC&rdquo;, click <strong>More info</strong> &rarr; <strong>Run anyway</strong>. SonicWave is open source with zero telemetry.
                </>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="cursor-modal-footer cursor-success-modal-footer">
          <div className="cursor-success-footer-actions">
            <button
              type="button"
              className="cursor-button-primary cursor-success-guide-btn"
              onClick={() => {
                onClose();
                if (onNavigate) onNavigate('install', '/install');
                else window.location.href = '/install';
              }}
            >
              <span>View Full Installation Guide</span>
              <ArrowRight size={14} />
            </button>

            <button
              type="button"
              className="cursor-button-secondary"
              onClick={() => {
                onClose();
                if (onNavigate) onNavigate('troubleshooting', '/troubleshooting');
                else window.location.href = '/troubleshooting';
              }}
            >
              <HelpCircle size={14} />
              <span>Troubleshooting &amp; FAQ</span>
            </button>
          </div>

          <div className="cursor-success-retry-row">
            <span className="cursor-success-retry-text">
              Download didn&apos;t start?{' '}
              <button
                type="button"
                className="cursor-success-retry-link"
                onClick={() => {
                  if (isApk) triggerApkDownload();
                  else if (isMac) triggerMacZipDownload();
                  else if (isExe) triggerExeDownload();
                  else triggerZipDownload();
                }}
              >
                Click here to retry
              </button>
            </span>
            <button
              type="button"
              className="cursor-button-ghost cursor-success-done-btn"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
