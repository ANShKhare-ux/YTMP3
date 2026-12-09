import React, { useState } from 'react';
import { useDocumentMetadata } from './legal/useDocumentMetadata';
import DownloadSuccessModal, { triggerZipDownload } from './DownloadSuccessModal';
import { BrandLogo, WindowsIcon } from './ui/BrandIcons';
import { PACKAGE_SPECS } from '../utils/packageSpecs';
import {
  Home,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Cpu,
  ShieldCheck,
  FileQuestion,
  Download,
  Activity,
  ExternalLink
} from 'lucide-react';

const DESTINATION_CARDS = [
  {
    title: 'Browser Audio Analyzer',
    desc: 'Inspect MP3, WAV, FLAC, and M4A files locally in your browser to verify spectral cutoffs and ID3 tags.',
    href: '/tools/audio-analyzer',
    view: 'audio-analyzer',
    icon: Activity,
    badge: 'Web Tool'
  },
  {
    title: 'Engineering Guides',
    desc: 'Deep technical articles on spotting upscaled 320k MP3s, codec selection, and FFmpeg DASH muxing.',
    href: '/guides',
    view: 'guides',
    icon: BookOpen,
    badge: 'Articles'
  },
  {
    title: 'Download Center',
    desc: `Get SonicWave v1.0.0 (${PACKAGE_SPECS.windowsZip.sizeLabel} portable zip or ${PACKAGE_SPECS.windowsExe.sizeLabel} installer) with zero telemetry.`,
    href: '/download',
    view: 'download',
    icon: Download,
    badge: 'Desktop'
  },
  {
    title: 'Supported Platforms',
    desc: 'Compatibility matrix for YouTube, Instagram, TikTok, Twitter/X, SoundCloud & 1000+ sites.',
    href: '/supported-platforms',
    view: 'platforms-guide',
    icon: Cpu,
    badge: 'Specs'
  },
  {
    title: 'Troubleshooting & FAQ',
    desc: 'Diagnostic guides for bot verification, network timeouts, and SmartScreen alerts.',
    href: '/troubleshooting',
    view: 'troubleshooting',
    icon: HelpCircle,
    badge: 'Help'
  },
  {
    title: 'Contact & Support',
    desc: 'Get in touch with the development team or submit GitHub issues for assistance.',
    href: '/contact',
    view: 'contact',
    icon: FileQuestion,
    badge: 'Support'
  }
];

export default function NotFound({ onNavigate }) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);

  useDocumentMetadata({
    title: '404: Page Not Found : SonicWave',
    description: 'The requested page could not be found. Return to the SonicWave homepage or setup guide.',
    canonical: 'https://ytmp-3-five.vercel.app/404',
    noindex: true
  });

  const handleLinkClick = (e, path, view) => {
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(view, path);
    } else {
      window.location.href = path;
    }
  };

  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    triggerZipDownload();
    setIsDownloadSuccessOpen(true);
  };

  return (
    <div className="cursor-canvas-root legal-shell" data-theme="dark">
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
            <span className="cursor-nav-version-badge">404</span>
          </a>

          <nav className="cursor-nav-links" aria-label="Quick Navigation">
            <a href="/" className="cursor-nav-link" onClick={(e) => handleLinkClick(e, '/', 'landing')}>Home</a>
            <a href="/tools/audio-analyzer" className="cursor-nav-link" onClick={(e) => handleLinkClick(e, '/tools/audio-analyzer', 'audio-analyzer')}>Audio Analyzer</a>
            <a href="/guides" className="cursor-nav-link" onClick={(e) => handleLinkClick(e, '/guides', 'guides')}>Guides</a>
            <a href="/install" className="cursor-nav-link" onClick={(e) => handleLinkClick(e, '/install', 'install')}>Docs</a>
            <a href="/about" className="cursor-nav-link" onClick={(e) => handleLinkClick(e, '/about', 'about')}>About</a>
            <a href="/contact" className="cursor-nav-link" onClick={(e) => handleLinkClick(e, '/contact', 'contact')}>Support</a>
          </nav>

          <div className="cursor-nav-actions">
            <button
              type="button"
              className="cursor-button-primary cursor-nav-download-btn"
              onClick={handleDownload}
            >
              <WindowsIcon size={14} />
              <span>Download .zip</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main 404 Hero */}
      <main className="not-found-main" id="main-content">
        <div className="not-found-hero">
          {/* Status Badge */}
          <div className="not-found-badge">
            <span className="not-found-dot" aria-hidden="true" />
            <span>HTTP 404 &bull; Route not found</span>
          </div>

          {/* Decorative Waveform */}
          <div className="not-found-waveform" aria-hidden="true">
            <span className="nf-bar nf-bar-1" />
            <span className="nf-bar nf-bar-2" />
            <span className="nf-bar nf-bar-3" />
            <span className="nf-bar nf-bar-4" />
            <span className="nf-bar nf-bar-5" />
          </div>

          {/* Large Typographic 404 */}
          <h1 className="not-found-code">404</h1>

          <h2 className="not-found-title">
            Audio Frequency Lost in Static
          </h2>

          <p className="not-found-desc">
            The page, route, or resource you are looking for does not exist, has been relocated, or is temporarily out of broadcast range. The converter engine is running smoothly.
          </p>

          {/* Action Buttons */}
          <div className="not-found-actions">
            <button
              type="button"
              className="cursor-button-primary cursor-btn-lg not-found-btn"
              onClick={(e) => handleLinkClick(e, '/', 'landing')}
            >
              <Home size={16} />
              <span>Return to Homepage</span>
            </button>

            <button
              type="button"
              className="cursor-button-secondary cursor-btn-lg not-found-btn"
              onClick={(e) => handleLinkClick(e, '/install', 'install')}
            >
              <BookOpen size={16} />
              <span>Installation Guide</span>
            </button>

            <button
              type="button"
              className="cursor-button-ghost cursor-btn-lg not-found-back-btn"
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={16} />
              <span>Go Back</span>
            </button>
          </div>
        </div>

        {/* Directory of Suggested Destinations */}
        <section className="not-found-directory" aria-label="Suggested Destinations">
          <div className="not-found-directory-header">
            <h3 className="not-found-directory-title">Popular destinations</h3>
            <p className="not-found-directory-sub">Jump directly to a section across SonicWave</p>
          </div>

          <div className="not-found-grid">
            {DESTINATION_CARDS.map((card) => {
              const IconComponent = card.icon;
              return (
                <a
                  key={card.title}
                  href={card.href}
                  className="not-found-card"
                  onClick={(e) => handleLinkClick(e, card.href, card.view)}
                >
                  <div className="not-found-card-top">
                    <div className="not-found-card-icon">
                      <IconComponent size={18} />
                    </div>
                    <span className="not-found-card-badge">{card.badge}</span>
                  </div>
                  <h4 className="not-found-card-title">{card.title}</h4>
                  <p className="not-found-card-desc">{card.desc}</p>
                  <div className="not-found-card-footer">
                    <span>Navigate</span>
                    <ArrowRight size={13} className="not-found-arrow" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="legal-footer">
        <div className="legal-footer-container">
          <div className="legal-footer-top">
            <div className="legal-footer-brand">
              <BrandLogo size={20} />
              <span className="legal-footer-name">SonicWave</span>
            </div>
            <div className="legal-footer-nav" aria-label="Footer Navigation">
              <a href="/" onClick={(e) => handleLinkClick(e, '/', 'landing')}>Home</a>
              <a href="/install" onClick={(e) => handleLinkClick(e, '/install', 'install')}>Install Guide</a>
              <a href="/supported-platforms" onClick={(e) => handleLinkClick(e, '/supported-platforms', 'platforms-guide')}>Platforms &amp; Formats</a>
              <a href="/troubleshooting" onClick={(e) => handleLinkClick(e, '/troubleshooting', 'troubleshooting')}>Troubleshooting</a>
              <a href="/privacy" onClick={(e) => handleLinkClick(e, '/privacy', 'privacy')}>Privacy Policy</a>
              <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms', 'terms')}>Terms</a>
              <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact', 'contact')}>Contact</a>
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
            <span>&copy; {new Date().getFullYear()} SonicWave Contributors. 404 Error Handler &bull; Open Source Media Utility.</span>
            <span>MIT License.</span>
          </div>
        </div>
      </footer>

      {/* SaaS Download Success Dialogbox */}
      <DownloadSuccessModal
        isOpen={isDownloadSuccessOpen}
        onClose={() => setIsDownloadSuccessOpen(false)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
