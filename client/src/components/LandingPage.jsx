import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  Zap,
  ShieldCheck,
  Music2,
  Video,
  Play,
  Pause,
  Volume2,
  VolumeX,
  CheckCircle2,
  XCircle,
  Terminal,
  HardDrive,
  Tag,
  X,
  Menu,
  FolderArchive
} from 'lucide-react';
import FaqAccordion from './ui/FaqAccordion';
import HalftoneWordmarkFooter from './ui/halftone-wordmark-footer';
import { BrandLogo, WindowsIcon, AppleIcon, AndroidIcon, AudioGlyphField } from './ui/BrandIcons';
import DownloadSuccessModal, { triggerZipDownload, triggerExeDownload, triggerMacZipDownload, triggerApkDownload } from './DownloadSuccessModal';
import { PACKAGE_SPECS } from '../utils/packageSpecs';
import { demoAudioSynth } from '../utils/demoAudioSynth';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Draggable } from 'gsap/Draggable';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, Draggable);
}

// Demo tracks for interactive preview
const DEMO_TRACKS = [
  {
    id: 1,
    title: 'Neon Horizon',
    artist: 'Synthwave Odyssey',
    format: 'MP3',
    quality: '320 kbps',
    duration: 184,
    waveform: [40, 65, 85, 55, 95, 75, 100, 80, 60, 90, 70, 85, 50, 95, 80, 60, 75, 90, 65, 80, 55, 70, 85, 60]
  },
  {
    id: 2,
    title: 'Midnight Rain Lofi',
    artist: 'ChillHop Sessions',
    format: 'FLAC',
    quality: 'Lossless 24-bit',
    duration: 142,
    waveform: [30, 45, 60, 40, 70, 55, 65, 80, 50, 75, 60, 70, 45, 60, 55, 40, 65, 50, 45, 55, 40, 50, 60, 35]
  },
  {
    id: 3,
    title: 'Acoustic Sunset',
    artist: 'Live Studio Session',
    format: 'MP4',
    quality: '1080p HD',
    duration: 215,
    waveform: [50, 70, 90, 60, 85, 95, 80, 100, 75, 90, 85, 95, 70, 85, 90, 65, 80, 95, 70, 85, 60, 75, 90, 55]
  }
];

// Supported Platforms
const PLATFORMS = [
  { name: 'YouTube', type: 'Video & Audio', badge: '1080p / 320k' },
  { name: 'Instagram', type: 'Reels, Posts & Stories', badge: 'High-Speed MP4' },
  { name: 'TikTok', type: 'Videos & Audio Stems', badge: 'Original Audio' },
  { name: 'Twitter / X', type: 'Clips & Audio Spaces', badge: 'Direct Stream' },
  { name: 'SoundCloud', type: 'Original Tracks & Sets', badge: 'Lossless / MP3' },
  { name: 'Reddit', type: 'Video with Audio Multiplex', badge: 'Merged Audio' },
  { name: 'Facebook', type: 'Reels & Public Videos', badge: 'HD Video' },
  { name: 'Twitch', type: 'Clips & Highlights', badge: '1080p 60fps' },
  { name: 'Vimeo', type: 'High-Definition Showcase', badge: 'Original Bitrate' },
  { name: 'Bandcamp', type: 'Independent Audio', badge: 'Audiophile FLAC' },
  { name: 'Bilibili', type: 'Media & Playlists', badge: 'Full HD' },
  { name: 'Mixcloud', type: 'DJ Sets & Podcasts', badge: '320 kbps Stream' }
];

// FAQs
const FAQS = [
  {
    q: 'Why choose local software over web-based online converters?',
    a: 'Cloud converter websites throttle download speeds to a single thread, introduce security risks via popup redirects, and frequently compress audio down to 128 kbps. SonicWave executes locally on your PC or Mac with a 16-stream parallel turbo engine, local FFmpeg & yt-dlp extraction, zero popups in the desktop client, and authentic 320 kbps MP3 and 1080p MP4 output.'
  },
  {
    q: 'Do I need to install Python, FFmpeg, or modify system environment variables?',
    a: 'No. SonicWave is self-bootstrapping. When you launch start.bat on Windows or start.sh on macOS, the software automatically downloads and verifies the official yt-dlp and FFmpeg binaries into its local server directory. No manual configuration is required.'
  },
  {
    q: 'Does SonicWave support macOS (Apple Silicon & Intel)?',
    a: 'Yes. SonicWave fully supports macOS across both Apple Silicon (M1/M2/M3/M4) and Intel x64 architectures. Download the macOS ZIP package, run start.sh in Terminal, and enjoy authentic 320 kbps MP3 and 1080p MP4 conversions with the exact same high-speed 16-stream parallel turbo engine.'
  },
  {
    q: 'Can I use SonicWave on my Android phone?',
    a: 'Yes. SonicWave is available as a standalone Android APK (Android 8.0+). It embeds Python 3.11, yt-dlp, FFmpeg, and aria2c inside the app, running extraction on your device without a PC or server. Tap Share inside YouTube, Instagram, or TikTok and pick SonicWave to convert directly.'
  },
  {
    q: 'Which audio and video formats are supported?',
    a: 'SonicWave supports MP3 (at 320k, 256k, 192k, and 128k CBR/VBR), AAC (M4A), uncompressed WAV, and FLAC for audio. For video, it supports MP4 in 1080p Full HD, 720p HD, and 480p SD with automatically multiplexed stereo audio.'
  },
  {
    q: 'Is SonicWave open-source and free of telemetry?',
    a: 'Yes. SonicWave is completely free and open-source. There are no subscriptions, no locked tiers, and zero user telemetry or URL tracking. All conversions happen entirely on your machine.'
  },
  {
    q: 'Does SonicWave inject album artwork and ID3 metadata tags?',
    a: 'Yes. Converted audio tracks automatically have ID3 tags embedded with the video title, uploader name, and high-resolution thumbnail artwork so your files display cleanly in Windows Media Player, Apple Music, iTunes, Groove, Spotify, and mobile players.'
  },
  {
    q: 'How are extraction rules updated when upstream video platforms change?',
    a: 'SonicWave includes a 1-click binary updater. Press Ctrl+K in the app and select "Update Engine (yt-dlp)" to pull the latest extraction definitions directly from the official upstream repository in seconds.'
  }
];

const FOOTER_COLUMNS = [
  {
    title: 'Web Tools & Guides',
    links: [
      { label: 'Browser Audio Analyzer', href: '/tools/audio-analyzer' },
      { label: 'Browser Audio Editor', href: '/tools/audio-editor' },
      { label: 'Engineering Guides', href: '/guides' },
      { label: 'Spot Fake 320k MP3s', href: '/guides/mp3-320kbps-vs-128kbps-spectral-analysis' },
      { label: 'Codec Comparison', href: '/guides/opus-aac-flac-wav-codec-comparison' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Product & Docs',
    links: [
      { label: 'Installation guide', href: '/install' },
      { label: 'Supported platforms', href: '/supported-platforms' },
      { label: 'Troubleshooting & FAQ', href: '/troubleshooting' },
      { label: 'Features', href: '#features' },
      { label: 'Speed comparison', href: '#comparison' },
      { label: 'Specifications', href: '#specs' },
    ],
  },
  {
    title: 'Company & legal',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of use', href: '/terms' },
      { label: 'Copyright & abuse', href: '/copyright-acceptable-use' },
      { label: 'Contact & support', href: '/contact' },
    ],
  },
  {
    title: 'Download',
    links: [
      { label: 'All downloads', href: '/download' },
      { label: 'Android (.apk)', href: '/SonicWave.apk' },
      { label: 'Windows (.exe)', href: '/SonicWave-Custom-Installer.exe' },
      { label: 'Windows (.zip)', href: '/SonicWave-v1.0.0-Windows.zip' },
      { label: 'macOS (.zip)', href: '/SonicWave-v1.0.0-macOS.zip' },
      { label: 'Fair use', href: '/copyright-acceptable-use' },
    ],
  },
];

export default function LandingPage({
  onNavigate,
  onReplayIntro
}) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState('exe');
  const [userPlatform, setUserPlatform] = useState(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return 'win';
    const ua = navigator.userAgent || navigator.platform || '';
    if (/Android/i.test(ua)) return 'android';
    return /Mac|iPhone|iPad/i.test(ua) ? 'mac' : 'win';
  });
  const [setupTab, setSetupTab] = useState(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return 'win';
    const ua = navigator.userAgent || navigator.platform || '';
    if (/Android/i.test(ua)) return 'android';
    return /Mac|iPhone|iPad/i.test(ua) ? 'mac' : 'win';
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDemoTrack, setSelectedDemoTrack] = useState(DEMO_TRACKS[0]);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoProgress, setDemoProgress] = useState(32);
  const [isMuted, setIsMuted] = useState(false);
  const [showcaseMode, setShowcaseMode] = useState('audio');
  const [selectedCarouselSlide, setSelectedCarouselSlide] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const progressTimerRef = useRef(null);

  // GSAP Animation Scoping & Interactive Element Refs
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const wrapRef = useRef(null);
  const knobRef = useRef(null);
  const trackRef = useRef(null);

  // Simulated playback timer & Web Audio synth lifecycle for the demo preview widget
  useEffect(() => {
    if (isPlayingDemo) {
      progressTimerRef.current = setInterval(() => {
        setDemoProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 500);
    } else {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      demoAudioSynth.stop();
    }
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [isPlayingDemo]);

  useEffect(() => {
    demoAudioSynth.setMuted(isMuted);
  }, [isMuted]);

  useEffect(() => () => demoAudioSynth.dispose(), []);

  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [ctaElevated, setCtaElevated] = useState(false);

  // Dynamic navbar scroll state, reading progress, and IntersectionObserver scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);
      setCtaElevated(scrollY > 450);

      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - winHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      if (scrollY < 300 || (docHeight > 0 && scrollY > docHeight - 240)) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const sectionIds = ['platforms', 'how-it-works', 'features', 'comparison', 'specs', 'faq'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visibleEntries[0].target.id);
        } else if (window.scrollY < 300) {
          setActiveSection('');
        }
      },
      {
        rootMargin: '-20% 0px -50% 0px',
        threshold: [0, 0.2, 0.5, 0.8]
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useGSAP(() => {
    gsap.fromTo(
      ['.sw-hero-copy > *', wrapRef.current],
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'opacity,transform'
      }
    );

    if (knobRef.current && trackRef.current) {
      Draggable.create(knobRef.current, {
        type: 'x',
        bounds: trackRef.current,
        onDrag: function () {
          const width = trackRef.current.offsetWidth;
          const pct = Math.max(0, Math.min(100, (this.x / width) * 100));
          setDemoProgress(pct);
        }
      });
    }
  }, { scope: containerRef });

  // Subtle waveform bar response when playing
  useEffect(() => {
    if (!isPlayingDemo) {
      gsap.killTweensOf('.cursor-waveform-col');
      gsap.set('.cursor-waveform-col', { scaleY: 1 });
    }
  }, [isPlayingDemo]);

  const handleSmoothScroll = (e, targetHref) => {
    if (!targetHref || !targetHref.startsWith('#')) return;
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (targetHref === '#hero' || targetHref === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.querySelector(targetHref);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTogglePlayDemo = () => {
    const next = !isPlayingDemo;
    if (next) {
      demoAudioSynth.start(selectedDemoTrack, isMuted);
    } else {
      demoAudioSynth.stop();
    }
    setIsPlayingDemo(next);
  };

  const handleSelectTrack = (track) => {
    demoAudioSynth.start(track, isMuted);
    setSelectedDemoTrack(track);
    setDemoProgress(0);
    setIsPlayingDemo(true);
  };

  const formatSeconds = (sec) => {
    const mins = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleDownloadZip = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType('zip');
    triggerZipDownload();
    setIsDownloadSuccessOpen(true);
  };

  const handleDownloadExe = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType('exe');
    triggerExeDownload();
    setIsDownloadSuccessOpen(true);
  };

  const handleDownloadMac = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType('mac');
    triggerMacZipDownload();
    setIsDownloadSuccessOpen(true);
  };

  const handleDownloadApk = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType('apk');
    triggerApkDownload();
    setIsDownloadSuccessOpen(true);
  };

  const handleDownloadClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (onNavigate) {
      onNavigate('download', '/download');
    } else {
      window.location.href = '/download';
    }
  };

  return (
    <div className="cursor-canvas-root" data-theme="dark" ref={containerRef}>
      {/* Keyboard Accessibility: Skip to Main Content Link */}
      <a href="#main-content" className="cursor-skip-link" onClick={(e) => handleSmoothScroll(e, '#main-content')}>
        Skip to main content
      </a>

      {/* =========================================================================
          TOP NAV (Dynamic Frosted Glass, Reading Progress, Active Section Spy)
          ========================================================================= */}
      <header className={`cursor-top-nav ${isScrolled ? 'is-scrolled' : ''}`} role="banner">
        {/* Dynamic Reading / Scroll Progress Bar */}
        <div className="cursor-nav-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

        <div className="cursor-nav-container">
          <a
            href="/"
            className="cursor-nav-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            title="SonicWave - Back to Top"
          >
            <BrandLogo size={24} />
            <span className="cursor-brand-title">SonicWave</span>
            <span className="cursor-nav-version-badge">v1.0.0</span>
          </a>

          <nav className="cursor-nav-links" aria-label="Main Navigation">
            <a
              href="#features"
              className={`cursor-nav-link ${activeSection === 'features' ? 'is-active' : ''}`}
              onClick={(e) => {
                setActiveSection('features');
                handleSmoothScroll(e, '#features');
              }}
            >
              Features
            </a>
            <a
              href="/tools/audio-analyzer"
              className="cursor-nav-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('audio-analyzer', '/tools/audio-analyzer');
                }
              }}
            >
              Audio Analyzer
            </a>
            <a
              href="/guides"
              className="cursor-nav-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('guides', '/guides');
                }
              }}
            >
              Guides
            </a>
            <a
              href="/install"
              className="cursor-nav-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('install', '/install');
                }
              }}
            >
              Docs
            </a>
            <a
              href="/about"
              className="cursor-nav-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('about', '/about');
                }
              }}
            >
              About
            </a>
            <a
              href="/contact"
              className="cursor-nav-link"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('contact', '/contact');
                }
              }}
            >
              Contact
            </a>
          </nav>

          <div className="cursor-nav-actions">
            <button
              type="button"
              className={`cursor-button-primary cursor-nav-download-btn ${ctaElevated ? 'is-elevated' : ''}`}
              onClick={handleDownloadClick}
              id="nav-download-btn"
              aria-label="Download SonicWave"
            >
              <Download size={14} strokeWidth={1.5} aria-hidden="true" />
              <span className="cursor-nav-download-text">Download</span>
            </button>

            <button
              type="button"
              className="cursor-nav-mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isMobileMenuOpen ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="cursor-mobile-menu-drawer" role="dialog" aria-label="Mobile Navigation">
            <nav className="cursor-mobile-nav-links" aria-label="Mobile Navigation Links">
              <a
                href="#features"
                className={`cursor-mobile-nav-link ${activeSection === 'features' ? 'is-active' : ''}`}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  setActiveSection('features');
                  handleSmoothScroll(e, '#features');
                }}
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className={`cursor-mobile-nav-link ${activeSection === 'how-it-works' ? 'is-active' : ''}`}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  setActiveSection('how-it-works');
                  handleSmoothScroll(e, '#how-it-works');
                }}
              >
                How it works
              </a>
              <a
                href="#platforms"
                className={`cursor-mobile-nav-link ${activeSection === 'platforms' ? 'is-active' : ''}`}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  setActiveSection('platforms');
                  handleSmoothScroll(e, '#platforms');
                }}
              >
                Platforms
              </a>
              <a
                href="#comparison"
                className={`cursor-mobile-nav-link ${activeSection === 'comparison' ? 'is-active' : ''}`}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  setActiveSection('comparison');
                  handleSmoothScroll(e, '#comparison');
                }}
              >
                Comparison
              </a>
              <a
                href="#specs"
                className={`cursor-mobile-nav-link ${activeSection === 'specs' ? 'is-active' : ''}`}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  setActiveSection('specs');
                  handleSmoothScroll(e, '#specs');
                }}
              >
                Specs
              </a>
              <a
                href="#faq"
                className={`cursor-mobile-nav-link ${activeSection === 'faq' ? 'is-active' : ''}`}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  setActiveSection('faq');
                  handleSmoothScroll(e, '#faq');
                }}
              >
                FAQ
              </a>
              <a
                href="/tools/audio-analyzer"
                className="cursor-mobile-nav-link"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('audio-analyzer', '/tools/audio-analyzer');
                  }
                }}
              >
                Audio Analyzer Tool
              </a>
              <a
                href="/tools/audio-editor"
                className="cursor-mobile-nav-link"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('audio-editor', '/tools/audio-editor');
                  }
                }}
              >
                Audio Trimmer &amp; Normalizer
              </a>
              <a
                href="/guides"
                className="cursor-mobile-nav-link"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('guides', '/guides');
                  }
                }}
              >
                Engineering Guides
              </a>
              <a
                href="/install"
                className="cursor-mobile-nav-link"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('install', '/install');
                  }
                }}
              >
                Docs &amp; Guide
              </a>
              <a
                href="/about"
                className="cursor-mobile-nav-link"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('about', '/about');
                  }
                }}
              >
                About Us
              </a>
              <a
                href="/contact"
                className="cursor-mobile-nav-link"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('contact', '/contact');
                  }
                }}
              >
                Contact &amp; Support
              </a>
            </nav>
            <div className="cursor-mobile-menu-actions">
              <button
                type="button"
                className="cursor-button-primary cursor-mobile-download-btn cursor-btn-download-now"
                onClick={(e) => { setIsMobileMenuOpen(false); handleDownloadClick(e); }}
                aria-label="Download SonicWave"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Download SonicWave</span>
              </button>
              <button
                type="button"
                className="cursor-button-secondary cursor-mobile-download-btn"
                onClick={(e) => { setIsMobileMenuOpen(false); handleDownloadExe(e); }}
              >
                <WindowsIcon size={16} />
                <span>Windows Native (.exe)</span>
              </button>
              <button
                type="button"
                className="cursor-button-secondary cursor-mobile-download-btn"
                onClick={(e) => { setIsMobileMenuOpen(false); handleDownloadZip(e); }}
              >
                <FolderArchive size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Web Portable (.zip)</span>
              </button>
              <button
                type="button"
                className="cursor-button-secondary cursor-mobile-download-btn"
                onClick={(e) => { setIsMobileMenuOpen(false); handleDownloadApk(e); }}
              >
                <AndroidIcon size={16} />
                <span>Android Standalone (.apk)</span>
              </button>
              <button
                type="button"
                className="cursor-button-secondary cursor-mobile-download-btn"
                onClick={(e) => { setIsMobileMenuOpen(false); handleDownloadMac(e); }}
              >
                <AppleIcon size={16} />
                <span>macOS Package (.zip)</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Landmark for WCAG 2.2 AA Compliance */}
      <main id="main-content" tabIndex={-1} aria-label="SonicWave Product Overview">

      {/* =========================================================================
          HERO SECTION (Asymmetric studio split above interactive Studio deck)
          ========================================================================= */}
      <section className="cursor-hero-section" id="hero">
        <div className="cursor-hero-container">
          <div className="sw-hero-split">
            <div className="sw-hero-copy">
              <h1 className="cursor-display-xl">
                Browser audio tools, forensics &amp; local media studio
              </h1>

              <p className="cursor-body-lg">
                Inspect MP3 bitrates and FFT spectra, trim and normalize WAV tracks directly in your browser, read FFmpeg codec engineering guides, or run our open-source offline desktop utility on {userPlatform === 'android' ? 'Android, Windows, and macOS' : userPlatform === 'mac' ? 'macOS, Windows, and Android' : 'Windows, macOS, and Android'}.
              </p>

              <div className="cursor-hero-cta-row">
                <a
                  href="/tools/audio-analyzer"
                  className="cursor-button-primary cursor-btn-lg"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('audio-analyzer', '/tools/audio-analyzer');
                    }
                  }}
                >
                  <Zap size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Open Audio Analyzer</span>
                </a>

                <a
                  href="/tools/audio-editor"
                  className="cursor-button-secondary cursor-btn-lg"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('audio-editor', '/tools/audio-editor');
                    }
                  }}
                >
                  <Music2 size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Trim &amp; Normalize Audio</span>
                </a>

                <button
                  type="button"
                  className="cursor-button-secondary cursor-btn-lg cursor-btn-download-now"
                  onClick={handleDownloadClick}
                  id="hero-download-btn"
                  aria-label="Download SonicWave"
                >
                  <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Desktop App</span>
                </button>
              </div>

              <div className="cursor-hero-sub-formats">
                <span className="cursor-hero-format-detected">
                  <span className="cursor-status-dot" aria-hidden="true" />
                  {userPlatform === 'android' ? 'Detected Android' : userPlatform === 'mac' ? 'Detected macOS' : 'Detected Windows'}
                </span>
                <span className="cursor-hero-format-divider">&middot;</span>
                <button type="button" className="cursor-hero-format-link" onClick={handleDownloadExe}>
                  <WindowsIcon size={14} /> Windows (.exe)
                </button>
                <span className="cursor-hero-format-divider">&middot;</span>
                <button type="button" className="cursor-hero-format-link" onClick={handleDownloadZip}>
                  <FolderArchive size={14} strokeWidth={1.5} aria-hidden="true" /> Portable (.zip)
                </button>
                <span className="cursor-hero-format-divider">&middot;</span>
                <button type="button" className="cursor-hero-format-link" onClick={handleDownloadApk}>
                  <AndroidIcon size={14} /> Android (.apk)
                </button>
                <span className="cursor-hero-format-divider">&middot;</span>
                <button type="button" className="cursor-hero-format-link" onClick={handleDownloadMac}>
                  <AppleIcon size={14} /> macOS (.zip)
                </button>
              </div>
            </div>

            <div className="sw-hero-visual" aria-hidden="true">
              <AudioGlyphField isPlaying={isPlayingDemo} />
            </div>
          </div>
        </div>

        {/* Interactive app preview window */}
        <div className="cursor-product-panel-wrap" ref={wrapRef}>
          <div className="cursor-product-screenshot-card" ref={cardRef} aria-label="SonicWave Desktop Software Preview">
            {/* Window title bar */}
            <div className="cursor-window-bar">
              <div className="cursor-window-left">
                <span className="cursor-status-dot-sm" aria-hidden="true" />
                <span className="cursor-window-title">SonicWave Studio &middot; 16-stream local engine</span>
              </div>
              <div className="cursor-window-right">
                <span className="cursor-mono-status">
                  <span>Port 3001 &middot; {selectedDemoTrack.quality} &middot; 44.1 kHz</span>
                </span>
              </div>
            </div>

            {/* In-app workspace preview */}
            <div className="cursor-window-content" data-showcase-mode={showcaseMode}>
              {/* Internal header bar */}
              <div className="cursor-preview-top-strip">
                <div className="cursor-preview-status">
                  <span className="cursor-accent-indicator" aria-hidden="true" />
                  <span>
                    {showcaseMode === 'carousel'
                      ? '4-item gallery extraction'
                      : showcaseMode === 'android'
                      ? 'Android Share Sheet pipeline'
                      : 'Audio extraction & analyzer'}
                  </span>
                </div>
                <div className="cursor-showcase-controls">
                  <div className="cursor-showcase-tabs" role="tablist" aria-label="SonicWave showcase modes">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={showcaseMode === 'audio'}
                      className={`cursor-showcase-tab ${showcaseMode === 'audio' ? 'active' : ''}`}
                      onClick={() => setShowcaseMode('audio')}
                    >
                      Studio audio
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={showcaseMode === 'carousel'}
                      className={`cursor-showcase-tab ${showcaseMode === 'carousel' ? 'active' : ''}`}
                      onClick={() => setShowcaseMode('carousel')}
                    >
                      Carousel &amp; photos
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={showcaseMode === 'android'}
                      className={`cursor-showcase-tab ${showcaseMode === 'android' ? 'active' : ''}`}
                      onClick={() => setShowcaseMode('android')}
                    >
                      Android app
                    </button>
                  </div>
                  <div className="cursor-preview-tags">
                    {showcaseMode === 'carousel' ? (
                      <>
                        <span className="cursor-spec-tag active">Original JPG/PNG</span>
                        <span className="cursor-spec-tag">Batch ZIP</span>
                      </>
                    ) : showcaseMode === 'android' ? (
                      <>
                        <span className="cursor-spec-tag active">ARM64 APK</span>
                        <span className="cursor-spec-tag">{PACKAGE_SPECS.androidApk.sizeLabel}</span>
                      </>
                    ) : (
                      <>
                        <span className="cursor-spec-tag active">320 kbps MP3</span>
                        <span className="cursor-spec-tag">FLAC 24-bit</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {showcaseMode === 'carousel' && (
                <div className="cursor-showcase-panel" role="tabpanel" aria-label="Carousel and photo extraction preview">
                  <div className="cursor-carousel-grid">
                    <div className="cursor-carousel-sidebar">
                      <div className="cursor-micro-label">Detected gallery items (4 slides)</div>
                      {[
                        { idx: 0, label: 'Slide 01 • Studio Session.jpg', res: '1080 × 1350 • 1.8 MB' },
                        { idx: 1, label: 'Slide 02 • Gear Chain.jpg', res: '1080 × 1350 • 2.1 MB' },
                        { idx: 2, label: 'Slide 03 • Mastering Rack.png', res: '1440 × 1440 • 3.4 MB' },
                        { idx: 3, label: 'Slide 04 • Reel Clip.mp4', res: '1080 × 1920 • 60 FPS' }
                      ].map((slide) => (
                        <button
                          key={slide.idx}
                          type="button"
                          className={`cursor-track-row ${selectedCarouselSlide === slide.idx ? 'active' : ''}`}
                          onClick={() => setSelectedCarouselSlide(slide.idx)}
                        >
                          <div className="cursor-track-icon">
                            <span style={{ fontSize: 12, fontFamily: 'var(--cursor-font-mono)' }}>0{slide.idx + 1}</span>
                          </div>
                          <div className="cursor-track-details">
                            <span className="cursor-track-title">{slide.label}</span>
                            <span className="cursor-track-artist">{slide.res}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="cursor-visualizer-surface">
                      <div className="cursor-vis-head">
                        <div>
                          <div className="cursor-vis-title">
                            {[
                              'Instagram Carousel · Slide 01',
                              'Instagram Carousel · Slide 02',
                              'Reddit / X High-Res Photo · Slide 03',
                              'Instagram Reel HD Clip · Slide 04'
                            ][selectedCarouselSlide]}
                          </div>
                          <div className="cursor-vis-sub">
                            Zero watermark · EXIF preserved · Individual save or gallery ZIP archive
                          </div>
                        </div>
                        <span className="cursor-vis-badge">Batch ZIP ready</span>
                      </div>
                      <div className="cursor-carousel-stage">
                        {[0, 1, 2, 3].map((idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedCarouselSlide(idx)}
                            className={`cursor-carousel-card ${selectedCarouselSlide === idx ? 'active' : ''}`}
                          >
                            <span className="cursor-carousel-card-num">0{idx + 1}</span>
                            <span className="cursor-carousel-card-kind">
                              {idx === 3 ? '1080p MP4' : 'Original photo'}
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="cursor-controls-row">
                        <span className="cursor-mono-time">instagram.com/p/C9xSonicWave · 4 items</span>
                        <span className="cursor-spec-tag active">Save all (.zip)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showcaseMode === 'android' && (
                <div className="cursor-showcase-panel" role="tabpanel" aria-label="Android Share Sheet extraction preview">
                  <div className="cursor-android-grid">
                    <div className="cursor-visualizer-surface">
                      <div className="cursor-vis-head">
                        <div>
                          <div className="cursor-vis-title">On-device Android Share Sheet pipeline</div>
                          <div className="cursor-vis-sub">
                            Tap Share in YouTube, Instagram, X, or TikTok &rarr; pick SonicWave &rarr; saved to Downloads
                          </div>
                        </div>
                        <span className="cursor-vis-badge">Android 8.0–15</span>
                      </div>
                      <div className="cursor-android-steps">
                        <div className="cursor-android-step">
                          <span className="cursor-spec-tag active">Step 1</span>
                          <span>Share any link directly to SonicWave from native social apps</span>
                        </div>
                        <div className="cursor-android-step">
                          <span className="cursor-spec-tag active">Step 2</span>
                          <span>Embedded FFmpeg + yt-dlp extracts 320k MP3, M4A, or 1080p MP4 locally</span>
                        </div>
                        <div className="cursor-android-step">
                          <span className="cursor-spec-tag active">Step 3</span>
                          <span>Plays offline with built-in background audio &amp; media notification controls</span>
                        </div>
                      </div>
                    </div>
                    <div className="cursor-visualizer-surface cursor-mobile-sheet-mock">
                      <div className="cursor-micro-label">Android share intent</div>
                      <div className="cursor-mobile-sheet-card">
                        <div className="cursor-track-title">SonicWave Converter</div>
                        <div className="cursor-track-artist">URL detected &bull; Ready to extract</div>
                        <div className="cursor-mobile-format-pills">
                          <span className="cursor-spec-tag active">MP3 320k</span>
                          <span className="cursor-spec-tag">MP4 1080p</span>
                          <span className="cursor-spec-tag">Photos ZIP</span>
                        </div>
                      </div>
                      <a
                        href="/SonicWave.apk"
                        download="SonicWave.apk"
                        className="cursor-button-primary"
                        style={{ justifyContent: 'center', marginTop: 'auto' }}
                      >
                        <Download size={14} strokeWidth={1.5} aria-hidden="true" />
                        <span>Download APK ({PACKAGE_SPECS.androidApk.sizeLabel})</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Player Grid */}
              <div className="cursor-demo-grid">
                {/* Track Selector Column */}
                <div className="cursor-demo-tracks">
                  <span className="cursor-micro-label">Sample presets</span>
                  {DEMO_TRACKS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`cursor-track-row ${selectedDemoTrack.id === t.id ? 'active' : ''}`}
                      onClick={() => handleSelectTrack(t)}
                      aria-pressed={selectedDemoTrack.id === t.id}
                      aria-label={`Audition sample preset: ${t.title} by ${t.artist} (${t.quality})`}
                    >
                      <div className="cursor-track-icon">
                        {t.format === 'MP4' ? <Video size={14} strokeWidth={1.5} aria-hidden="true" /> : <Music2 size={14} strokeWidth={1.5} aria-hidden="true" />}
                      </div>
                      <div className="cursor-track-details">
                        <span className="cursor-track-title">{t.title}</span>
                        <span className="cursor-track-artist">{t.artist} &bull; {t.quality}</span>
                      </div>
                      {selectedDemoTrack.id === t.id && isPlayingDemo && (
                        <div className="cursor-mini-eq" aria-hidden="true">
                          <span className="eq-bar b1" />
                          <span className="eq-bar b2" />
                          <span className="eq-bar b3" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Main Visualizer Panel */}
                <div className="cursor-visualizer-surface">
                  <div className="cursor-vis-head">
                    <div>
                      <p className="cursor-vis-title">{selectedDemoTrack.title}</p>
                      <p className="cursor-vis-sub">{selectedDemoTrack.artist} &bull; Embedded ID3 Tags</p>
                    </div>
                    <span className="cursor-vis-badge">{selectedDemoTrack.format} &bull; {selectedDemoTrack.quality}</span>
                  </div>

                  {/* Frequency Spectrum */}
                  <div className="cursor-waveform-spectrum" aria-hidden="true">
                    {selectedDemoTrack.waveform.map((val, idx) => {
                      const isActive = (idx / selectedDemoTrack.waveform.length) * 100 <= demoProgress;
                      const animatedHeight = isPlayingDemo
                        ? Math.min(100, Math.max(15, val + Math.sin(idx + demoProgress * 0.5) * 18))
                        : val * 0.5;
                      return (
                        <div
                          key={idx}
                          className={`cursor-waveform-col ${isActive ? 'active' : ''}`}
                          style={{
                            height: `${animatedHeight}%`,
                            transition: 'height 160ms var(--cursor-ease)'
                          }}
                          aria-hidden="true"
                        />
                      );
                    })}
                  </div>

                  {/* Keyboard-Accessible Scrubber Slider (WCAG 2.1 AA) */}
                  <div className="cursor-scrubber-row">
                    <span className="cursor-mono-time">
                      {formatSeconds(Math.floor((demoProgress / 100) * selectedDemoTrack.duration))}
                    </span>
                    <div
                      className="cursor-track-bar"
                      ref={trackRef}
                      role="slider"
                      tabIndex={0}
                      aria-label="Demo audio scrubber"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(demoProgress)}
                      aria-valuetext={`${formatSeconds(Math.floor((demoProgress / 100) * selectedDemoTrack.duration))} of ${formatSeconds(selectedDemoTrack.duration)}`}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                          e.preventDefault();
                          setDemoProgress((p) => Math.min(100, p + 5));
                        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                          e.preventDefault();
                          setDemoProgress((p) => Math.max(0, p - 5));
                        } else if (e.key === 'Home') {
                          e.preventDefault();
                          setDemoProgress(0);
                        } else if (e.key === 'End') {
                          e.preventDefault();
                          setDemoProgress(100);
                        }
                      }}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickX = e.clientX - rect.left;
                        const pct = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
                        setDemoProgress(pct);
                      }}
                    >
                      <div className="cursor-track-bar-fill" style={{ width: `${demoProgress}%` }} />
                      <div className="cursor-track-knob" ref={knobRef} style={{ left: `${demoProgress}%` }} />
                    </div>
                    <span className="cursor-mono-time">{formatSeconds(selectedDemoTrack.duration)}</span>
                  </div>

                  {/* Controls & CRO Bridge CTA */}
                  <div className="cursor-controls-row">
                    <button
                      type="button"
                      className="cursor-play-btn"
                      onClick={handleTogglePlayDemo}
                      aria-label={isPlayingDemo ? 'Pause Demo Audio' : 'Play Demo Audio'}
                    >
                      {isPlayingDemo ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" style={{ marginLeft: '1px' }} />}
                    </button>

                    <button
                      type="button"
                      className="cursor-button-secondary cursor-btn-sm cursor-vis-cta-bridge"
                      onClick={handleDownloadClick}
                      aria-label="Download SonicWave to convert your own media files"
                    >
                      <span>Convert your own media &rarr;</span>
                    </button>

                    <button
                      type="button"
                      className="cursor-icon-btn"
                      onClick={() => setIsMuted(!isMuted)}
                      title={isMuted ? 'Unmute' : 'Mute'}
                      aria-label={isMuted ? 'Unmute demo audio' : 'Mute demo audio'}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported platforms */}
      <section className="cursor-section" id="platforms">
        <div className="cursor-container">
          <div className="cursor-section-header">
            <span className="cursor-eyebrow">Supported platforms</span>
            <h2 className="cursor-display-lg">One binary, every media platform</h2>
            <p className="cursor-subhead">
              Continuous upstream extractor updates supporting 1,000+ media sites
              with automatic audio extraction and video demuxing.
            </p>
          </div>

          <div className="cursor-platforms-grid">
            {PLATFORMS.map((p, idx) => (
              <div key={idx} className="cursor-platform-tile">
                <div className="cursor-platform-top">
                  <span className="cursor-platform-name">{p.name}</span>
                  <span className="cursor-platform-tag">{p.badge}</span>
                </div>
                <span className="cursor-platform-desc">{p.type}</span>
              </div>
            ))}
          </div>

          <div className="cursor-callout-panel">
            <Zap size={16} strokeWidth={1.5} className="cursor-accent-icon" aria-hidden="true" />
            <span>
              Supports YouTube Shorts, 4K, Playlists, Instagram Reels, TikTok Sounds, Twitter/X Clips, Facebook, SoundCloud Sets, Vimeo, and Reddit video track fusion with zero cloud proxies.
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3-STEP SETUP (DESIGN-cursor.md: surface-1, 14px rounded, hairline)
          ========================================================================= */}
      <section className="cursor-section cursor-section-alt" id="how-it-works">
        <div className="cursor-container">
          <div className="cursor-section-header cursor-install-header">
            <span className="cursor-eyebrow">Installation</span>
            <h2 className="cursor-display-lg">
              Up and running in <span className="cursor-accent-counter">30</span> seconds
            </h2>
            <p className="cursor-subhead">
              No manual Python installations. No environment variable configuration.
              Download, extract, and convert.
            </p>

            {/* Platform switcher tabs */}
            <div className="cursor-setup-tabs">
              {[
                { id: 'win', label: 'Windows (start.bat)', Icon: WindowsIcon },
                { id: 'mac', label: 'macOS (start.sh)', Icon: AppleIcon },
                { id: 'android', label: 'Android (.apk)', Icon: AndroidIcon }
              ].map(({ id, label, Icon }) => {
                const active = setupTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSetupTab(id)}
                    className={`cursor-setup-tab ${active ? 'active' : ''}`}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cursor-steps-wrapper">
            <div className="cursor-steps-grid">
              {/* Step 1 */}
              <div className="cursor-step-card" data-step="1">
                <div className="cursor-step-header">
                  <div className="cursor-step-index">01</div>
                  <div className="cursor-step-icon-badge">
                    <Download size={16} strokeWidth={1.5} className="step-icon-download" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="cursor-card-title">{setupTab === 'android' ? 'Download APK' : 'Download & extract'}</h3>
                <p className="cursor-card-body">
                  {setupTab === 'android'
                    ? 'Download SonicWave.apk directly to your Android device and tap Install (enable unknown sources if prompted).'
                    : setupTab === 'mac'
                    ? 'Download the SonicWave macOS ZIP package and extract it to your Applications or home folder.'
                    : 'Download the SonicWave Windows ZIP package or Custom Installer and extract it to any folder.'}
                </p>
                <div className="cursor-mono-snippet" title={setupTab === 'android' ? 'Android APK installer' : setupTab === 'mac' ? 'macOS portable zip archive' : 'Windows portable zip archive'}>
                  <div className="cursor-snippet-left">
                    <FolderArchive size={14} strokeWidth={1.5} className="cursor-snippet-icon" aria-hidden="true" />
                    <code>{setupTab === 'android' ? 'SonicWave.apk' : setupTab === 'mac' ? 'SonicWave-v1.0.0-macOS.zip' : 'SonicWave-v1.0.0-Windows.zip'}</code>
                  </div>
                  <span className="cursor-snippet-tag">{setupTab === 'android' ? PACKAGE_SPECS.androidApk.sizeLabel : setupTab === 'mac' ? PACKAGE_SPECS.macZip.sizeLabel : PACKAGE_SPECS.windowsZip.sizeLabel}</span>
                </div>
              </div>

              {/* Step 2 */}
              <div className="cursor-step-card" data-step="2">
                <div className="cursor-step-header">
                  <div className="cursor-step-index">02</div>
                  <div className="cursor-step-icon-badge">
                    <Terminal size={16} strokeWidth={1.5} className="step-icon-terminal" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="cursor-card-title">{setupTab === 'android' ? 'Share or paste link' : setupTab === 'mac' ? 'Run start.sh' : 'Launch start.bat'}</h3>
                <p className="cursor-card-body">
                  {setupTab === 'android' ? (
                    <>Tap <strong>Share</strong> inside YouTube, Instagram, or TikTok and pick <strong>SonicWave</strong>, or paste any link in the app.</>
                  ) : setupTab === 'mac' ? (
                    <>Open Terminal in the extracted folder and run <strong>./start.sh</strong> to verify yt-dlp &amp; FFmpeg and open the app.</>
                  ) : (
                    <>Double-click <strong>start.bat</strong>. The launcher boots the local server, fetches yt-dlp &amp; FFmpeg, and opens the studio.</>
                  )}
                </p>
                <div className="cursor-mono-snippet" title={setupTab === 'android' ? 'System Share Sheet' : 'Self-bootstrapping script'}>
                  <div className="cursor-snippet-left">
                    <Terminal size={14} strokeWidth={1.5} className="cursor-snippet-icon" aria-hidden="true" />
                    <code>{setupTab === 'android' ? 'ACTION_SEND · Share sheet' : setupTab === 'mac' ? './start.sh' : '.\\start.bat'}</code>
                  </div>
                  <span className="cursor-snippet-tag status-live">Auto-setup</span>
                </div>
              </div>

              {/* Step 3 */}
              <div className="cursor-step-card" data-step="3">
                <div className="cursor-step-header">
                  <div className="cursor-step-index">03</div>
                  <div className="cursor-step-icon-badge">
                    <Music2 size={16} strokeWidth={1.5} className="step-icon-music" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="cursor-card-title">{setupTab === 'android' ? 'Convert on-device' : 'Convert and stream'}</h3>
                <p className="cursor-card-body">
                  {setupTab === 'android'
                    ? 'Embedded yt-dlp & FFmpeg save 320 kbps MP3 or 1080p MP4 directly into Downloads/SonicWave/.'
                    : 'Paste any media URL, pick 320 kbps MP3 or 1080p MP4 with 16-stream downloads, preview locally, and save to disk.'}
                </p>
                <div className="cursor-mono-snippet" title="Supported audio and video codecs">
                  <div className="cursor-snippet-formats">
                    <span className="format-chip active">MP3</span>
                    <span className="format-chip">MP4</span>
                    <span className="format-chip">WAV</span>
                    <span className="format-chip">FLAC</span>
                    <span className="format-chip">M4A</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURE CARDS (DESIGN-cursor.md: surface-1, 12px radius, 24px padding)
          ========================================================================= */}
      <section className="cursor-section" id="features">
        <div className="cursor-container">
          <div className="cursor-section-header">
            <span className="cursor-eyebrow">Engine architecture</span>
            <h2 className="cursor-display-lg">Engineered for fidelity and speed</h2>
            <p className="cursor-subhead">
              Local desktop and mobile software built to replace ad-funded web converters.
            </p>
          </div>

          <div className="cursor-features-grid">
            <div className="cursor-feature-card">
              <div className="cursor-card-icon-box">
                <Zap size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">16-stream parallel download</h3>
                <p className="cursor-card-body">
                  Splits downloads across 16 parallel TCP connections to bypass single-stream throttling on long tracks and mixes.
                </p>
              </div>
            </div>

            <div className="cursor-feature-card">
              <div className="cursor-card-icon-box">
                <Music2 size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">True 320 kbps and lossless audio</h3>
                <p className="cursor-card-body">
                  No fake upscaling. Extract genuine 320 kbps CBR/VBR MP3, or export uncompressed WAV and lossless FLAC.
                </p>
              </div>
            </div>

            <div className="cursor-feature-card">
              <div className="cursor-card-icon-box">
                <Video size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">1080p Full HD video merge</h3>
                <p className="cursor-card-body">
                  Downloads the highest video stream and muxes it with stereo audio via local FFmpeg.
                </p>
              </div>
            </div>

            <div className="cursor-feature-card">
              <div className="cursor-card-icon-box">
                <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Local execution, zero telemetry</h3>
                <p className="cursor-card-body">
                  No third-party servers between you and the source. Extraction, conversion, and tagging happen on your device.
                </p>
              </div>
            </div>

            <div className="cursor-feature-card">
              <div className="cursor-card-icon-box">
                <Tag size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Automatic ID3 tags and cover art</h3>
                <p className="cursor-card-body">
                  Every converted track embeds title, artist, and high-resolution cover artwork directly into the audio file.
                </p>
              </div>
            </div>

            <div className="cursor-feature-card">
              <div className="cursor-card-icon-box">
                <Play size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Studio player and local library</h3>
                <p className="cursor-card-body">
                  Audition converted tracks in the docked player with waveform playback, local history, and 1-click saving.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          COMPARISON TABLE (DESIGN-cursor.md: surface-1, hairline borders, no shadows)
          ========================================================================= */}
      <section className="cursor-section cursor-section-alt" id="comparison">
        <div className="cursor-container">
          <div className="cursor-section-header">
            <span className="cursor-eyebrow">Benchmark comparison</span>
            <h2 className="cursor-display-lg">SonicWave vs. typical web converters</h2>
            <p className="cursor-subhead">
              Why running native desktop software on Windows is faster, cleaner, and safer than browser-based converter sites.
            </p>
          </div>

          <div className="cursor-table-wrap">
            <table className="cursor-comparison-table" aria-label="Feature Comparison Matrix">
              <thead>
                <tr>
                  <th className="th-spec">Metric</th>
                  <th className="th-sonic">SonicWave for Windows</th>
                  <th className="th-others">Typical Online Web Converters</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="td-spec">
                    <strong>Download speed</strong>
                    <span>Parallel TCP chunking</span>
                  </td>
                  <td className="td-sonic">
                    <div className="status-cell good">
                      <CheckCircle2 size={16} strokeWidth={1.5} />
                      <span>16-stream parallel download</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="status-cell bad">
                      <XCircle size={16} />
                      <span>Throttled single-thread (1&ndash;3 MB/s capped)</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="td-spec">
                    <strong>Advertisements &amp; redirects</strong>
                    <span>Malware, banners &amp; popups</span>
                  </td>
                  <td className="td-sonic">
                    <div className="status-cell good">
                      <CheckCircle2 size={16} />
                      <span>Zero popups or redirects (ad-free desktop app)</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="status-cell bad">
                      <XCircle size={16} />
                      <span>Deceptive popups, fake download buttons</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="td-spec">
                    <strong>Audio authenticity</strong>
                    <span>Bitrate encoding &amp; fidelity</span>
                  </td>
                  <td className="td-sonic">
                    <div className="status-cell good">
                      <CheckCircle2 size={16} />
                      <span>True 320 kbps MP3, FLAC &amp; WAV</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="status-cell bad">
                      <XCircle size={16} />
                      <span>Fake 128k transcode labeled as 320k</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="td-spec">
                    <strong>Media length limits</strong>
                    <span>Maximum supported duration</span>
                  </td>
                  <td className="td-sonic">
                    <div className="status-cell good">
                      <CheckCircle2 size={16} />
                      <span>Unlimited (Download 5-hour sets &amp; mixes)</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="status-cell bad">
                      <XCircle size={16} />
                      <span>Hard-capped at 10 to 20 minutes max</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="td-spec">
                    <strong>Privacy &amp; data security</strong>
                    <span>Telemetry and logging</span>
                  </td>
                  <td className="td-sonic">
                    <div className="status-cell good">
                      <CheckCircle2 size={16} />
                      <span>Runs 100% locally on your machine</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="status-cell bad">
                      <XCircle size={16} />
                      <span>URLs and IP addresses logged on remote cloud</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="td-spec">
                    <strong>Integrated media player</strong>
                    <span>In-app listening &amp; preview</span>
                  </td>
                  <td className="td-sonic">
                    <div className="status-cell good">
                      <CheckCircle2 size={16} />
                      <span>Desktop player with waveform visualizer</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="status-cell bad">
                      <XCircle size={16} />
                      <span>None (Raw download link only)</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SYSTEM SPECIFICATIONS
          ========================================================================= */}
      <section className="cursor-section" id="specs">
        <div className="cursor-container">
          <div className="cursor-section-header">
            <span className="cursor-eyebrow">Hardware requirements</span>
            <h2 className="cursor-display-lg">System specifications</h2>
            <p className="cursor-subhead">
              Lightweight, responsive, and self-contained.
            </p>
          </div>

          <div className="cursor-specs-grid">
            <div className="cursor-spec-card">
              <span className="cursor-spec-label">Operating system</span>
              <span className="cursor-spec-value">Windows, Android &amp; macOS</span>
              <span className="cursor-spec-detail">Android 8.0+ &bull; Win 11/10 (64-bit) &bull; macOS 12+ (Apple Silicon &amp; Intel)</span>
            </div>

            <div className="cursor-spec-card">
              <span className="cursor-spec-label">Processor</span>
              <span className="cursor-spec-value">Intel Core, AMD Ryzen &bull; Apple M1-M4</span>
              <span className="cursor-spec-detail">Dual-Core 1.5 GHz or Apple Silicon</span>
            </div>

            <div className="cursor-spec-card">
              <span className="cursor-spec-label">Memory</span>
              <span className="cursor-spec-value">2 GB RAM</span>
              <span className="cursor-spec-detail">4 GB Recommended</span>
            </div>

            <div className="cursor-spec-card">
              <span className="cursor-spec-label">Disk footprint</span>
              <span className="cursor-spec-value">~120 MB Free Space</span>
              <span className="cursor-spec-detail">Auto-provisions local binaries</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WEB TOOLS & TECHNICAL KNOWLEDGE BASE
          ========================================================================= */}
      <section className="cursor-section" id="knowledge-base">
        <div className="cursor-container">
          <div className="cursor-section-header">
            <span className="cursor-eyebrow">Browser tools &amp; guides</span>
            <h2 className="cursor-display-lg">Audio engineering tools &amp; technical articles</h2>
            <p className="cursor-subhead">
              Inspect local audio files directly in your browser or read deep dives on codecs, spectral forensics, and metadata framing.
            </p>
          </div>

          <div className="cursor-features-grid">
            <a
              href="/tools/audio-analyzer"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('audio-analyzer', '/tools/audio-analyzer');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <Zap size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Browser Audio Inspector &amp; FFT Analyzer</h3>
                <p className="cursor-card-body">
                  Check MP3, WAV, FLAC, and M4A headers, peak/RMS dBFS, ID3 tags, and 16 kHz spectral shelves offline with zero uploads.
                </p>
              </div>
            </a>

            <a
              href="/tools/audio-editor"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('audio-editor', '/tools/audio-editor');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <Music2 size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Browser Audio Trimmer &amp; Normalizer</h3>
                <p className="cursor-card-body">
                  Trim clips, apply fade-in/out curves, normalize peaks to -1.0 dBFS, and export clean 16-bit WAV locally.
                </p>
              </div>
            </a>

            <a
              href="/guides/mp3-320kbps-vs-128kbps-spectral-analysis"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('guide-mp3-320kbps-vs-128kbps-spectral-analysis', '/guides/mp3-320kbps-vs-128kbps-spectral-analysis');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <Music2 size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">How to Spot Fake 320 kbps MP3s</h3>
                <p className="cursor-card-body">
                  Learn how perceptual low-pass filters work and why upscaled 128k files reveal a brick-wall cutoff near 16 kHz.
                </p>
              </div>
            </a>

            <a
              href="/guides/opus-aac-flac-wav-codec-comparison"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('guide-opus-aac-flac-wav-codec-comparison', '/guides/opus-aac-flac-wav-codec-comparison');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <Tag size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Opus vs. AAC vs. FLAC vs. WAV</h3>
                <p className="cursor-card-body">
                  Compare compression models, generation loss, and when direct M4A stream copy outperforms transcoding.
                </p>
              </div>
            </a>

            <a
              href="/guides/id3v2-metadata-album-art-architecture"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('guide-id3v2-metadata-album-art-architecture', '/guides/id3v2-metadata-album-art-architecture');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <HardDrive size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Inside ID3v2.4, Vorbis &amp; MP4 Tags</h3>
                <p className="cursor-card-body">
                  How syncsafe headers, APIC cover frames, and Vorbis comment blocks embed album art reliably across devices.
                </p>
              </div>
            </a>

            <a
              href="/guides"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('guides', '/guides');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <Terminal size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">All Engineering Guides</h3>
                <p className="cursor-card-body">
                  Browse the full technical knowledge base covering DASH stream muxing, faststart atoms, and archiving.
                </p>
              </div>
            </a>

            <a
              href="/changelog"
              className="cursor-feature-card"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('changelog', '/changelog');
                }
              }}
            >
              <div className="cursor-card-icon-box">
                <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="cursor-feature-copy">
                <h3 className="cursor-card-title">Engineering Changelog</h3>
                <p className="cursor-card-body">
                  Review ongoing releases, security audits, mobile engine milestones, and web platform updates.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAQ ACCORDION (VengeanceUI Style with Cursor & Spotify Theme)
          ========================================================================= */}
      <section className="cursor-section cursor-section-alt" id="faq">
        <div className="cursor-container-narrow">
          <div className="cursor-section-header">
            <span className="cursor-eyebrow">Questions &amp; answers</span>
            <h2 className="cursor-display-lg">Frequently asked questions</h2>
            <p className="cursor-subhead">
              Everything you need to know about SonicWave for Windows, Android, and macOS.
            </p>
          </div>

          <FaqAccordion
            items={FAQS.map((faq) => ({
              question: faq.q,
              answer: faq.a,
            }))}
          />
        </div>
      </section>

      {/* =========================================================================
          CTA BANNER (DESIGN-cursor.md: cta-banner, surface-1, rounded.lg, padding 48px)
          ========================================================================= */}
      <section className="cursor-section">
        <div className="cursor-container">
          <div className="cursor-cta-panel">
            <span className="cursor-eyebrow">Get started</span>
            <h2 className="cursor-display-md">
              Download SonicWave for {userPlatform === 'android' ? 'Android, Windows & macOS' : userPlatform === 'mac' ? 'macOS, Windows & Android' : 'Windows, Android & macOS'}
            </h2>
            <p className="cursor-subhead">
              Extract 320 kbps audio and 1080p video locally with zero popups or subscription limits.
            </p>
            <div className="cursor-cta-actions">
              <button
                type="button"
                className="cursor-button-primary cursor-btn-lg cursor-btn-download-now"
                onClick={handleDownloadClick}
                id="bottom-download-btn"
                aria-label="Download SonicWave"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Download SonicWave</span>
              </button>
            </div>

            <div className="cursor-hero-sub-formats" style={{ marginTop: '16px' }}>
              <button type="button" className="cursor-hero-format-link" onClick={handleDownloadExe}>
                <WindowsIcon size={13} /> Windows Native (.exe)
              </button>
              <span className="cursor-hero-format-divider">&bull;</span>
              <button type="button" className="cursor-hero-format-link" onClick={handleDownloadZip}>
                <FolderArchive size={13} /> Web Portable (.zip)
              </button>
              <span className="cursor-hero-format-divider">&bull;</span>
              <button type="button" className="cursor-hero-format-link" onClick={handleDownloadApk}>
                <AndroidIcon size={13} /> Android (.apk)
              </button>
              <span className="cursor-hero-format-divider">&bull;</span>
              <button type="button" className="cursor-hero-format-link" onClick={handleDownloadMac}>
                <AppleIcon size={13} /> macOS (.zip)
              </button>
            </div>
            <span className="cursor-micro-note">
              Android 8.0+ &bull; Windows 11 &amp; 10 &bull; macOS Sonoma, Ventura &amp; Monterey (Apple Silicon &amp; Intel) &bull; 100% Free &amp; Open Source
            </span>
          </div>
        </div>
      </section>
      </main>

      {/* =========================================================================
          HALFTONE WORDMARK FOOTER (Interactive Spring Dots & Shock Ring)
          ========================================================================= */}
      <HalftoneWordmarkFooter
        wordmark="sonicwave"
        label="SonicWave Media"
        meta="©2026 · Windows, Android & macOS · 16-stream local"
        columns={FOOTER_COLUMNS}
        backToTop={true}
        height="560px"
        crop={0.04}
        dotGap={6}
        radius={85}
        grain={0.35}
        preset="night"
        onNavigate={(href) => {
          if (href === '/SonicWave-Custom-Installer.exe') {
            handleDownloadExe();
          } else if (href === '/SonicWave-v1.0.0-Windows.zip') {
            handleDownloadZip();
          } else if (href === '/SonicWave-v1.0.0-macOS.zip') {
            handleDownloadMac();
          } else if (href === '/SonicWave.apk') {
            handleDownloadApk();
          } else if (onNavigate) {
            if (href === '/download') onNavigate('download', '/download');
            else if (href === '/tools/audio-analyzer') onNavigate('audio-analyzer', '/tools/audio-analyzer');
            else if (href === '/tools/audio-editor') onNavigate('audio-editor', '/tools/audio-editor');
            else if (href === '/guides') onNavigate('guides', '/guides');
            else if (href.startsWith('/guides/')) onNavigate(`guide-${href.slice('/guides/'.length)}`, href);
            else if (href === '/changelog') onNavigate('changelog', '/changelog');
            else if (href === '/about' || href === '/about-us') onNavigate('about', '/about');
            else if (href === '/install') onNavigate('install', '/install');
            else if (href === '/supported-platforms') onNavigate('platforms-guide', '/supported-platforms');
            else if (href === '/troubleshooting') onNavigate('troubleshooting', '/troubleshooting');
            else if (href === '/privacy') onNavigate('privacy', '/privacy');
            else if (href === '/terms') onNavigate('terms', '/terms');
            else if (href === '/copyright-acceptable-use') onNavigate('copyright', '/copyright-acceptable-use');
            else if (href === '/contact') onNavigate('contact', '/contact');
            else onNavigate('landing', href);
          } else {
            window.location.href = href;
          }
        }}
        palette={{
          background: '#0f0f10',
          ink: '#ededed',
          warm: '#1ed760',
        }}
      />

      {/* Download Success Dialogbox */}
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
