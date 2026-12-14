import React, { useState } from 'react';
import DownloadSuccessModal, {
  triggerZipDownload,
  triggerExeDownload,
  triggerMacZipDownload,
  triggerApkDownload
} from './DownloadSuccessModal';
import { useDocumentMetadata } from './legal/useDocumentMetadata';
import { BrandLogo, WindowsIcon, AppleIcon, AndroidIcon } from './ui/BrandIcons';
import LiquidButton from './LiquidButton';
import { PACKAGE_SPECS } from '../utils/packageSpecs';
import {
  Download,
  FolderArchive,
  ArrowLeft,
  Copy,
  Check
} from 'lucide-react';

export default function DownloadPage({ onNavigate }) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState('exe');
  const [copiedCmd, setCopiedCmd] = useState('');

  const [userPlatform] = useState(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return 'win';
    const ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) return 'android';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'mac';
    return 'win';
  });

  useDocumentMetadata({
    title: 'Download SonicWave : Official Windows, Android & macOS Installers',
    description: 'Download SonicWave v1.0.0 for Windows (Custom Native Installer & Portable ZIP), Android (Embedded Engine APK), and macOS. 100% free, open-source, with 16x parallel turbo media conversion.',
    canonical: 'https://sonicwave.js.org/download'
  });

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(''), 2500);
  };

  const startDownload = (type) => {
    setDownloadType(type);
    if (type === 'exe') triggerExeDownload();
    else if (type === 'apk') triggerApkDownload();
    else if (type === 'zip') triggerZipDownload();
    else if (type === 'mac') triggerMacZipDownload();
    setIsDownloadSuccessOpen(true);
  };

  return (
    <div className="cursor-canvas-root legal-shell" data-theme="dark" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <header className="cursor-top-nav" role="banner">
        <div className="cursor-nav-container">
          <a
            href="/"
            className="cursor-nav-brand"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('landing', '/');
              else window.location.href = '/';
            }}
            aria-label="SonicWave Home"
          >
            <BrandLogo size={24} />
            <span className="cursor-brand-title">SonicWave</span>
            <span className="cursor-nav-version-badge">v{PACKAGE_SPECS.version}</span>
          </a>

          <div className="cursor-nav-actions">
            <button
              type="button"
              className="cursor-button-secondary cursor-btn-sm"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('landing', '/');
                else window.location.href = '/';
              }}
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Back to home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Download Hub Container */}
      <main className="legal-main download-page-main" id="main-content">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--cursor-ink-muted)' }}>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('landing', '/')}
              style={{ background: 'none', border: 'none', color: 'var(--cursor-ink-muted)', cursor: 'pointer', padding: 0, fontSize: 'inherit', textDecoration: 'none' }}
            >
              Home
            </button>
            <span style={{ opacity: 0.5 }}>&rsaquo;</span>
            <span style={{ color: 'var(--cursor-ink)', fontWeight: 500 }}>Download Center</span>
          </div>
        </nav>

        {/* Hero Header Block */}
        <div className="legal-header-block" style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 32px' }}>
          <div className="legal-eyebrow-tag">
            Official distributions &bull; Windows &bull; Android &bull; macOS
          </div>
          <h1 className="legal-page-h1" style={{ fontSize: 'clamp(32px, 4.5vw, 40px)', marginTop: '8px' }}>
            Download SonicWave
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--cursor-ink-muted)', lineHeight: 1.55, margin: '8px 0 0' }}>
            Choose the package for your device. Every build runs locally with our 16-stream parallel engine and zero telemetry or ads.
          </p>
        </div>

        {/* Dynamic OS Detection Banner */}
        <div
          style={{
            backgroundColor: 'var(--cursor-surface-1)',
            border: '1px solid var(--cursor-hairline)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {userPlatform === 'android' ? (
              <AndroidIcon size={20} style={{ color: 'var(--cursor-primary-text)' }} />
            ) : userPlatform === 'mac' ? (
              <AppleIcon size={20} style={{ color: 'var(--cursor-primary-text)' }} />
            ) : (
              <WindowsIcon size={20} style={{ color: 'var(--cursor-primary-text)' }} />
            )}
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--cursor-ink)' }}>
                Detected operating system: {userPlatform === 'android' ? 'Android' : userPlatform === 'mac' ? 'macOS' : 'Microsoft Windows'}
              </div>
              <div style={{ fontSize: '13px', fontVariantNumeric: 'tabular-nums', color: 'var(--cursor-ink-muted)' }}>
                {userPlatform === 'android'
                  ? `Recommended: Android Standalone APK (${PACKAGE_SPECS.androidApk.sizeLabel}) — on-device extraction with Share Sheet support`
                  : userPlatform === 'mac'
                  ? `Recommended: macOS Portable Package (${PACKAGE_SPECS.macZip.sizeLabel}) — Apple Silicon & Intel ready`
                  : `Recommended: Windows Custom Installer (${PACKAGE_SPECS.windowsExe.sizeLabel}) — native desktop window & shortcuts`}
              </div>
            </div>
          </div>

          <LiquidButton
            as="button"
            type="button"
            variant="primary"
            className="cursor-btn-sm"
            onClick={() => startDownload(userPlatform === 'android' ? 'apk' : userPlatform === 'mac' ? 'mac' : 'exe')}
          >
            <Download size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Download for {userPlatform === 'android' ? 'Android' : userPlatform === 'mac' ? 'macOS' : 'Windows'}</span>
          </LiquidButton>
        </div>

        {/* 4 Download Methods Grid: 4 Aligned in a Single Line */}
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 500,
            color: 'var(--cursor-ink)',
            margin: '0 0 16px',
            letterSpacing: '-0.01em'
          }}
        >
          Official distribution packages
        </h2>
        <div className="download-methods-grid">
          {/* METHOD 1: Windows Native Custom Installer */}
          <div className={`download-method-card ${userPlatform === 'win' ? 'is-recommended' : ''}`}>
            <div className="download-card-header">
              <div className={`download-card-icon-box ${userPlatform === 'win' ? 'brand-accent' : ''}`}>
                <WindowsIcon size={16} />
              </div>
              <div>
                <span className={`download-card-method-tag ${userPlatform === 'win' ? 'brand-accent' : ''}`}>
                  Method 01{userPlatform === 'win' ? ' · Recommended' : ' · Native desktop'}
                </span>
                <h3 className="download-card-title">
                  Windows Custom Installer (.exe)
                </h3>
              </div>
            </div>

            <p className="download-card-desc">
              Frameless installer that sets up <code>SonicWave.exe</code>, Desktop &amp; Start Menu shortcuts, and opens in a standalone window without browser tabs.
            </p>

            <div className="download-card-specs">
              <div><strong>File:</strong> <code>{PACKAGE_SPECS.windowsExe.filename}</code></div>
              <div><strong>Size:</strong> {PACKAGE_SPECS.windowsExe.sizeLabel} &bull; <strong>OS:</strong> Win 11 &amp; 10 (64-bit)</div>
              <div><strong>Status:</strong> SHA-256 verified &bull; Uninstaller included</div>
            </div>

            <LiquidButton
              as="button"
              type="button"
              variant="primary"
              className="download-card-btn"
              onClick={() => startDownload('exe')}
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Download Installer (.exe)</span>
            </LiquidButton>

            <div className="download-card-guide">
              <h4 className="download-card-guide-title">
                How to Install &amp; Use:
              </h4>
              <ol className="download-card-guide-list">
                <li>Double-click <code>SonicWave-Custom-Installer.exe</code></li>
                <li>Click <strong>Install Now</strong> or pick an install folder</li>
                <li>Launch SonicWave from your Desktop shortcut</li>
                <li style={{ marginTop: '4px', color: 'var(--cursor-ink-subtle)' }}>
                  Defender / SmartScreen: if blocked or prompted, open <strong>Windows Security &rarr; Protection history &rarr; Allow on device</strong> (or click <u>More info</u> &rarr; <u>Run anyway</u>), or use the <strong>Portable ZIP</strong> (Method 03).
                </li>
              </ol>
            </div>
          </div>

          {/* METHOD 2: Android Standalone On-Device APK */}
          <div className={`download-method-card ${userPlatform === 'android' ? 'is-recommended' : ''}`}>
            <div className="download-card-header">
              <div className={`download-card-icon-box ${userPlatform === 'android' ? 'brand-accent' : ''}`}>
                <AndroidIcon size={16} />
              </div>
              <div>
                <span className={`download-card-method-tag ${userPlatform === 'android' ? 'brand-accent' : ''}`}>
                  Method 02{userPlatform === 'android' ? ' · Recommended' : ' · On-device mobile'}
                </span>
                <h3 className="download-card-title">
                  Android Standalone APK (.apk)
                </h3>
              </div>
            </div>

            <p className="download-card-desc">
              Standalone mobile app bundling Python 3.11, FFmpeg, and yt-dlp. Converts directly on phone hardware via Share Sheet with no PC needed.
            </p>

            <div className="download-card-specs">
              <div><strong>File:</strong> <code>{PACKAGE_SPECS.androidApk.filename}</code></div>
              <div><strong>Size:</strong> {PACKAGE_SPECS.androidApk.sizeLabel} &bull; <strong>OS:</strong> Android 8.0–15</div>
              <div><strong>Signature:</strong> Release keystore (v1–v3) &bull; SDK 34</div>
            </div>

            <LiquidButton
              as="button"
              type="button"
              variant="primary"
              className="download-card-btn"
              onClick={() => startDownload('apk')}
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Download APK ({PACKAGE_SPECS.androidApk.sizeLabel})</span>
            </LiquidButton>

            <div className="download-card-guide">
              <h4 className="download-card-guide-title">
                How to Install &amp; Use:
              </h4>
              <ol className="download-card-guide-list">
                <li>Tap <strong>Download APK</strong> on your phone</li>
                <li>If prompted, confirm <strong>Download anyway</strong></li>
                <li>Tap <code>SonicWave.apk</code> and enable <strong>Install unknown apps</strong> for your browser</li>
                <li>Open SonicWave, or tap <strong>Share</strong> in YouTube, Instagram, or TikTok to convert directly</li>
              </ol>
            </div>
          </div>

          {/* METHOD 3: Windows Portable Web ZIP */}
          <div className="download-method-card">
            <div className="download-card-header">
              <div className="download-card-icon-box">
                <FolderArchive size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <span className="download-card-method-tag">
                  Method 03 &bull; Portable web package
                </span>
                <h3 className="download-card-title">
                  Windows Portable ZIP (.zip)
                </h3>
              </div>
            </div>

            <p className="download-card-desc">
              Portable distribution with a 1-click <code>start.bat</code> launcher. Runs SonicWave inside Chrome, Edge, or Firefox without system installation.
            </p>

            <div className="download-card-specs">
              <div><strong>File:</strong> <code>{PACKAGE_SPECS.windowsZip.filename}</code></div>
              <div><strong>Size:</strong> {PACKAGE_SPECS.windowsZip.sizeLabel} &bull; <strong>OS:</strong> Win 11 &amp; 10</div>
              <div><strong>Launcher:</strong> 1-click <code>start.bat</code> &bull; Auto-bootstrap</div>
            </div>

            <LiquidButton
              as="button"
              type="button"
              variant="secondary"
              className="download-card-btn"
              onClick={() => startDownload('zip')}
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Download Portable ZIP (.zip)</span>
            </LiquidButton>

            <div className="download-card-guide">
              <h4 className="download-card-guide-title">
                How to Install &amp; Use:
              </h4>
              <ol className="download-card-guide-list">
                <li>Extract <code>SonicWave-v1.0.0-Windows.zip</code> to any folder</li>
                <li>Double-click <code>start.bat</code></li>
                <li>The script provisions local binaries and opens the studio at <code>localhost:5173</code></li>
              </ol>
            </div>
          </div>

          {/* METHOD 4: macOS Portable Package */}
          <div className={`download-method-card ${userPlatform === 'mac' ? 'is-recommended' : ''}`}>
            <div className="download-card-header">
              <div className={`download-card-icon-box ${userPlatform === 'mac' ? 'brand-accent' : ''}`}>
                <AppleIcon size={16} />
              </div>
              <div>
                <span className={`download-card-method-tag ${userPlatform === 'mac' ? 'brand-accent' : ''}`}>
                  Method 04{userPlatform === 'mac' ? ' · Recommended' : ' · macOS portable'}
                </span>
                <h3 className="download-card-title">
                  macOS Portable ZIP (.zip)
                </h3>
              </div>
            </div>

            <p className="download-card-desc">
              Configured for macOS 12+ (Sonoma, Ventura, Monterey) with POSIX launcher <code>start.sh</code> supporting Apple Silicon and Intel Macs.
            </p>

            <div className="download-card-specs">
              <div><strong>File:</strong> <code>{PACKAGE_SPECS.macZip.filename}</code></div>
              <div><strong>Size:</strong> {PACKAGE_SPECS.macZip.sizeLabel} &bull; <strong>OS:</strong> macOS 12+ (Arm64 &amp; x64)</div>
              <div><strong>Launcher:</strong> POSIX <code>start.sh</code> &bull; Auto-bootstrap</div>
            </div>

            <LiquidButton
              as="button"
              type="button"
              variant="secondary"
              className="download-card-btn"
              onClick={() => startDownload('mac')}
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Download macOS (.zip)</span>
            </LiquidButton>

            <div className="download-card-guide">
              <h4 className="download-card-guide-title">
                How to Install &amp; Use:
              </h4>
              <ol className="download-card-guide-list">
                <li>Unzip <code>SonicWave-v1.0.0-macOS.zip</code></li>
                <li>Open Terminal in the extracted folder and run:</li>
                <li style={{ listStyle: 'none', margin: '4px 0 4px -16px' }}>
                  <div style={{ background: 'var(--cursor-canvas-deep)', border: '1px solid var(--cursor-hairline)', borderRadius: '6px', padding: '6px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <code style={{ color: 'var(--cursor-primary-text)', fontSize: '12px', fontFamily: 'var(--cursor-font-mono)' }}>bash start.sh</code>
                    <button
                      type="button"
                      onClick={() => handleCopy('bash start.sh', 'mac-cmd')}
                      style={{ background: 'none', border: 'none', color: 'var(--cursor-ink-subtle)', cursor: 'pointer', padding: 2 }}
                      title="Copy command"
                      aria-label="Copy bash start.sh command"
                    >
                      {copiedCmd === 'mac-cmd' ? <Check size={14} strokeWidth={1.5} style={{ color: 'var(--cursor-semantic-success)' }} /> : <Copy size={14} strokeWidth={1.5} />}
                    </button>
                  </div>
                </li>
                <li>The script provisions yt-dlp &amp; FFmpeg and opens the studio in your browser</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Feature Comparison Matrix */}
        <section style={{ marginBottom: '64px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, color: 'var(--cursor-ink)', marginBottom: '16px' }}>
            Package comparison matrix
          </h2>
          <div style={{ overflowX: 'auto', backgroundColor: 'var(--cursor-surface-1)', border: '1px solid var(--cursor-hairline)', borderRadius: '12px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left', fontVariantNumeric: 'tabular-nums' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--cursor-surface-2)', borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--cursor-ink-muted)' }}>Capability</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--cursor-primary-text)' }}>Windows Native (.exe)</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--cursor-primary-text)' }}>Android APK (.apk)</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--cursor-ink)' }}>Web Portable (.zip)</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--cursor-ink)' }}>macOS Package (.zip)</th>
                </tr>
              </thead>
              <tbody style={{ color: 'var(--cursor-ink-muted)' }}>
                <tr style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-ink)', fontWeight: 500 }}>Execution mode</td>
                  <td style={{ padding: '12px 16px' }}>Native frameless window</td>
                  <td style={{ padding: '12px 16px' }}>On-device mobile app</td>
                  <td style={{ padding: '12px 16px' }}>Local web browser</td>
                  <td style={{ padding: '12px 16px' }}>Local web browser</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-ink)', fontWeight: 500 }}>Browser tabs required</td>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-semantic-success)', fontWeight: 500 }}>No (0 tabs)</td>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-semantic-success)', fontWeight: 500 }}>No (0 tabs)</td>
                  <td style={{ padding: '12px 16px' }}>Yes (1 tab)</td>
                  <td style={{ padding: '12px 16px' }}>Yes (1 tab)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-ink)', fontWeight: 500 }}>16-stream acceleration</td>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-semantic-success)', fontWeight: 500 }}>Yes (16 streams)</td>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-semantic-success)', fontWeight: 500 }}>Yes (Embedded engine)</td>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-semantic-success)', fontWeight: 500 }}>Yes (16 streams)</td>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-semantic-success)', fontWeight: 500 }}>Yes (16 streams)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-ink)', fontWeight: 500 }}>System integration</td>
                  <td style={{ padding: '12px 16px' }}>Desktop &amp; Start Menu</td>
                  <td style={{ padding: '12px 16px' }}>System Share Sheet</td>
                  <td style={{ padding: '12px 16px' }}>Manual <code>start.bat</code></td>
                  <td style={{ padding: '12px 16px' }}>Terminal <code>start.sh</code></td>
                </tr>
                <tr>
                  <td style={{ padding: '12px 16px', color: 'var(--cursor-ink)', fontWeight: 500 }}>Archive size</td>
                  <td style={{ padding: '12px 16px' }}>{PACKAGE_SPECS.windowsExe.sizeLabel}</td>
                  <td style={{ padding: '12px 16px' }}>{PACKAGE_SPECS.androidApk.sizeLabel}</td>
                  <td style={{ padding: '12px 16px' }}>{PACKAGE_SPECS.windowsZip.sizeLabel}</td>
                  <td style={{ padding: '12px 16px' }}>{PACKAGE_SPECS.macZip.sizeLabel}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Security & Installation FAQ */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 500, color: 'var(--cursor-ink)', marginBottom: '16px' }}>
            Frequently asked installation questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ backgroundColor: 'var(--cursor-surface-1)', border: '1px solid var(--cursor-hairline)', borderRadius: '12px', padding: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--cursor-ink)', margin: '0 0 8px' }}>
                Why does Windows Defender SmartScreen appear when running the Custom Installer?
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--cursor-ink-muted)', margin: 0, lineHeight: 1.55 }}>
                Windows Defender and SmartScreen flag newly released open-source binaries that do not carry commercial EV code-signing certificates. SonicWave is open-source and verifiable on GitHub. If SmartScreen appears, click <strong>More info</strong> &rarr; <strong>Run anyway</strong>. If Windows Defender blocks the file as &ldquo;potentially unwanted software&rdquo;, open <strong>Windows Security &rarr; Virus &amp; threat protection &rarr; Protection history</strong> and select <strong>Allow on device</strong>, or download the <strong>Windows Portable (.zip)</strong> package instead.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--cursor-surface-1)', border: '1px solid var(--cursor-hairline)', borderRadius: '12px', padding: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--cursor-ink)', margin: '0 0 8px' }}>
                How do I install the Android APK without &ldquo;App not installed as package appears to be invalid&rdquo;?
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--cursor-ink-muted)', margin: 0, lineHeight: 1.55 }}>
                Delete any older APK files from your Downloads folder and download the {PACKAGE_SPECS.androidApk.sizeLabel} release APK above. It is signed with full v1, v2, and v3 signatures and 4-byte zip alignment for Android 8.0 through Android 15.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--cursor-surface-1)', border: '1px solid var(--cursor-hairline)', borderRadius: '12px', padding: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--cursor-ink)', margin: '0 0 8px' }}>
                Do I need to install Python or FFmpeg manually?
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--cursor-ink-muted)', margin: 0, lineHeight: 1.55 }}>
                No. On Windows and macOS, SonicWave automatically downloads and verifies yt-dlp and FFmpeg on first run. On Android, the Python runtime and FFmpeg binaries are embedded inside the APK.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--cursor-hairline)', padding: '32px 24px', backgroundColor: 'var(--cursor-canvas-deep)', fontSize: '13px', color: 'var(--cursor-ink-muted)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>&copy; 2026 SonicWave Media. Released under MIT License.</div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button type="button" onClick={() => onNavigate && onNavigate('install', '/install')} style={{ background: 'none', border: 'none', color: 'var(--cursor-ink-muted)', cursor: 'pointer', padding: 0 }}>Install guide</button>
            <button type="button" onClick={() => onNavigate && onNavigate('platforms-guide', '/supported-platforms')} style={{ background: 'none', border: 'none', color: 'var(--cursor-ink-muted)', cursor: 'pointer', padding: 0 }}>Platforms</button>
            <button type="button" onClick={() => onNavigate && onNavigate('troubleshooting', '/troubleshooting')} style={{ background: 'none', border: 'none', color: 'var(--cursor-ink-muted)', cursor: 'pointer', padding: 0 }}>Troubleshooting</button>
            <button type="button" onClick={() => onNavigate && onNavigate('privacy', '/privacy')} style={{ background: 'none', border: 'none', color: 'var(--cursor-ink-muted)', cursor: 'pointer', padding: 0 }}>Privacy</button>
          </div>
        </div>
      </footer>

      {/* Download Success Dialogbox Modal */}
      <DownloadSuccessModal
        isOpen={isDownloadSuccessOpen}
        onClose={() => setIsDownloadSuccessOpen(false)}
        onNavigate={onNavigate}
        downloadType={downloadType}
        onSwitchType={(type) => setDownloadType(type)}
      />
    </div>
  );
}
