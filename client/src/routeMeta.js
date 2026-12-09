import { ENGINEERING_GUIDES } from './components/guides/guidesData.js';

const BASE_URL = 'https://ytmp-3-five.vercel.app';

export const STATIC_ROUTES = [
  {
    path: '/',
    view: 'landing',
    title: 'SonicWave — Browser Audio Forensics, Trim Studio & Engineering Guides',
    description: 'Inspect MP3 bitrates and FFT spectra, trim and normalize audio locally in your browser, explore FFmpeg codec engineering guides, or run our open-source offline desktop studio.',
    canonical: `${BASE_URL}/`
  },
  {
    path: '/tools/audio-analyzer',
    view: 'audio-analyzer',
    title: 'Browser Audio Inspector & Bitrate Forensics Tool | SonicWave',
    description: 'Inspect MP3, WAV, FLAC, M4A, and Ogg/Opus files locally in your browser. Verify true frequency cutoff, detect upscaled 320 kbps MP3s, check ID3v2 cover tags, peak dBFS, and crest factor.',
    canonical: `${BASE_URL}/tools/audio-analyzer`
  },
  {
    path: '/tools/audio-editor',
    view: 'audio-editor',
    title: 'Browser Audio Trimmer, Fade & Peak Normalizer | SonicWave',
    description: 'Trim audio clips, apply smooth fade-in and fade-out curves, normalize peak headroom to -1.0 dBFS, and export clean PCM WAV files directly in your browser with zero uploads.',
    canonical: `${BASE_URL}/tools/audio-editor`
  },
  {
    path: '/guides',
    view: 'guides',
    title: 'Audio & Media Engineering Guides | SonicWave Knowledge Base',
    description: 'Original technical articles on MP3 spectral forensics, Opus vs AAC vs FLAC codecs, ID3v2/Vorbis metadata architecture, FFmpeg DASH muxing, and digital archiving.',
    canonical: `${BASE_URL}/guides`
  },
  ...ENGINEERING_GUIDES.map((g) => ({
    path: `/guides/${g.slug}`,
    view: `guide-${g.slug}`,
    title: g.metaTitle,
    description: g.metaDescription,
    canonical: g.canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: g.title,
      description: g.metaDescription,
      url: g.canonical,
      datePublished: g.publishedAt,
      dateModified: g.updatedAt,
      author: { '@type': 'Person', name: g.author },
      publisher: { '@type': 'Organization', name: 'SonicWave', url: `${BASE_URL}/` }
    }
  })),
  {
    path: '/changelog',
    view: 'changelog',
    title: 'Engineering Changelog & Release Notes | SonicWave',
    description: 'Track ongoing SonicWave updates, web audio utilities, technical articles, security hardening, and Windows, macOS, and Android engine releases.',
    canonical: `${BASE_URL}/changelog`
  },
  {
    path: '/download',
    view: 'download',
    title: 'Download SonicWave : Official Windows, Android & macOS Installers',
    description: 'Download SonicWave v1.0.0 for Windows (Custom Native Installer & Portable ZIP), Android (Embedded Engine APK), and macOS. Free, open-source offline audio utility.',
    canonical: `${BASE_URL}/download`
  },
  {
    path: '/install',
    view: 'install',
    title: 'SonicWave Installation Guide : Windows, macOS & Android Setup',
    description: 'Step-by-step installation instructions for SonicWave on Windows 11/10, macOS (Apple Silicon & Intel), and Android phones.',
    canonical: `${BASE_URL}/install`
  },
  {
    path: '/supported-platforms',
    view: 'platforms-guide',
    title: 'Supported Platforms & Media Formats : SonicWave Audio & Video Specs',
    description: 'Technical guide to supported audio/video containers, 320 kbps MP3, FLAC, WAV, AAC, and 1080p MP4 FFmpeg specifications in SonicWave.',
    canonical: `${BASE_URL}/supported-platforms`
  },
  {
    path: '/troubleshooting',
    view: 'troubleshooting',
    title: 'SonicWave Troubleshooting & Diagnostic Guide : Fix Common Issues',
    description: 'Diagnose and resolve common issues in SonicWave for Windows and Android, including SmartScreen popups, Android APK sideloading permissions, and FFmpeg binary checks.',
    canonical: `${BASE_URL}/troubleshooting`
  },
  {
    path: '/about',
    view: 'about',
    title: 'About Us : SonicWave Open-Source Media Project',
    description: 'Learn about SonicWave, our mission to provide clean local media tools, our open-source philosophy, engineering standards, and the team behind the software.',
    canonical: `${BASE_URL}/about`
  },
  {
    path: '/privacy',
    view: 'privacy',
    title: 'Privacy Policy : SonicWave Media Utility',
    description: 'Learn how data, local audio processing, browser tools, storage, and device privacy are handled across the SonicWave website and desktop utility.',
    canonical: `${BASE_URL}/privacy`
  },
  {
    path: '/terms',
    view: 'terms',
    title: 'Terms of Use : SonicWave Media Utility',
    description: 'Review the terms of use for SonicWave. Understand permitted personal use, software licensing under MIT, disclaimers, and user responsibilities.',
    canonical: `${BASE_URL}/terms`
  },
  {
    path: '/copyright-acceptable-use',
    view: 'copyright',
    title: 'Copyright & Acceptable Use Policy : SonicWave',
    description: 'Guidelines on authorized personal archiving, Creative Commons media, copyright compliance, and acceptable use of the SonicWave software.',
    canonical: `${BASE_URL}/copyright-acceptable-use`
  },
  {
    path: '/contact',
    view: 'contact',
    title: 'Contact & Support : SonicWave Media Utility',
    description: 'Get in touch with the SonicWave maintainers. Access direct email support, community troubleshooting guides, binary updates, and open-source GitHub issue tracking.',
    canonical: `${BASE_URL}/contact`
  }
];

export function getRouteMeta(pathname) {
  const normalized = (pathname || '/').replace(/\/$/, '') || '/';
  return STATIC_ROUTES.find((r) => r.path === normalized) || {
    path: normalized,
    view: 'not-found',
    title: '404: Page Not Found : SonicWave',
    description: 'The requested page could not be found. Return to the SonicWave homepage or engineering guides.',
    canonical: `${BASE_URL}/404`,
    noindex: true
  };
}
