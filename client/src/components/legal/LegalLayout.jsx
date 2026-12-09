import React, { useState } from 'react';
import DownloadSuccessModal, { triggerExeDownload } from '../DownloadSuccessModal';
import { BrandLogo, WindowsIcon } from '../ui/BrandIcons';
import {
  ShieldCheck,
  FileText,
  Scale,
  HelpCircle,
  Info,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';

const LEGAL_TABS = [
  { id: 'about', label: 'About Us', path: '/about', icon: Info },
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy', icon: ShieldCheck },
  { id: 'terms', label: 'Terms of Use', path: '/terms', icon: FileText },
  { id: 'copyright', label: 'Copyright & Abuse', path: '/copyright-acceptable-use', icon: Scale },
  { id: 'contact', label: 'Contact & Support', path: '/contact', icon: HelpCircle },
];

export default function LegalLayout({
  activeTab,
  onNavigate,
  children
}) {
  const handleLinkClick = (e, path, view) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view, path);
    } else {
      window.location.href = path;
    }
  };

  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState('exe');

  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType('exe');
    triggerExeDownload();
    setIsDownloadSuccessOpen(true);
  };

  return (
    <div className="cursor-canvas-root legal-shell">
      {/* Top Navigation */}
      <header className="cursor-top-nav" role="banner">
        <div className="cursor-nav-container">
          <a
            href="/"
            className="cursor-nav-brand"
            onClick={(e) => handleLinkClick(e, '/', 'landing')}
            aria-label="SonicWave Home"
          >
            <BrandLogo size={24} />
            <span className="cursor-brand-title">SonicWave</span>
            <span className="cursor-nav-version-badge">Legal</span>
          </a>

          <div className="cursor-nav-actions">
            <a
              href="/"
              className="cursor-button-secondary cursor-btn-sm"
              onClick={(e) => handleLinkClick(e, '/', 'landing')}
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Back to home</span>
            </a>
            <button
              type="button"
              className="cursor-button-primary cursor-nav-download-btn"
              onClick={handleDownload}
              aria-label="Download SonicWave for Windows"
            >
              <WindowsIcon size={14} />
              <span className="cursor-nav-download-text">Download (.exe)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Legal Content Container */}
      <main id="main-content" tabIndex={-1} className="legal-main" role="main">
        <div className="legal-container">
          {/* Sub-Navigation Tabs */}
          <nav className="legal-tabs-bar" aria-label="Legal document tabs">
            {LEGAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.path}
                  className={`legal-tab-item ${isActive ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, tab.path, tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{tab.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Page Body */}
          <article className="legal-article">
            {children}
          </article>

          {/* Quick Cross-Navigation Cards */}
          <div className="legal-crossnav-grid">
            {LEGAL_TABS.filter((t) => t.id !== activeTab).map((t) => {
              const Icon = t.icon;
              return (
                <a
                  key={t.id}
                  href={t.path}
                  className="legal-crossnav-card"
                  onClick={(e) => handleLinkClick(e, t.path, t.id)}
                >
                  <div className="legal-crossnav-icon-wrap">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h4 className="legal-crossnav-title">{t.label}</h4>
                    <span className="legal-crossnav-desc">View official policy &rarr;</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </main>

      {/* Dedicated Legal Footer */}
      <footer className="legal-footer" role="contentinfo">
        <div className="legal-footer-container">
          <div className="legal-footer-top">
            <div className="legal-footer-brand">
              <strong>SonicWave Media Converter</strong>
              <p>Windows 64-bit Native Utility &bull; MIT Licensed Open Source</p>
            </div>
            <div className="legal-footer-links">
              <a href="/" onClick={(e) => handleLinkClick(e, '/', 'landing')}>Home</a>
              <a href="/tools/audio-analyzer" onClick={(e) => handleLinkClick(e, '/tools/audio-analyzer', 'audio-analyzer')}>Audio Analyzer</a>
              <a href="/tools/audio-editor" onClick={(e) => handleLinkClick(e, '/tools/audio-editor', 'audio-editor')}>Audio Editor</a>
              <a href="/guides" onClick={(e) => handleLinkClick(e, '/guides', 'guides')}>Guides</a>
              <a href="/changelog" onClick={(e) => handleLinkClick(e, '/changelog', 'changelog')}>Changelog</a>
              <a href="/install" onClick={(e) => handleLinkClick(e, '/install', 'install')}>Installation</a>
              <a href="/supported-platforms" onClick={(e) => handleLinkClick(e, '/supported-platforms', 'platforms-guide')}>Platforms &amp; Formats</a>
              <a href="/troubleshooting" onClick={(e) => handleLinkClick(e, '/troubleshooting', 'troubleshooting')}>Troubleshooting</a>
              <a href="/about" onClick={(e) => handleLinkClick(e, '/about', 'about')}>About Us</a>
              <a href="/privacy" onClick={(e) => handleLinkClick(e, '/privacy', 'privacy')}>Privacy Policy</a>
              <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms', 'terms')}>Terms of Use</a>
              <a href="/copyright-acceptable-use" onClick={(e) => handleLinkClick(e, '/copyright-acceptable-use', 'copyright')}>Copyright &amp; Abuse</a>
              <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact', 'contact')}>Contact &amp; Support</a>
              <a
                href="https://github.com/ANShKhare-ux/YTMP3"
                target="_blank"
                rel="noopener noreferrer"
                className="legal-external-link"
              >
                GitHub <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="legal-footer-bottom">
            <span>&copy; {new Date().getFullYear()} SonicWave Contributors. All rights reserved.</span>
            <span>Released under the terms of the MIT License.</span>
          </div>
        </div>
      </footer>

      {/* SaaS Download Success Dialogbox */}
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
