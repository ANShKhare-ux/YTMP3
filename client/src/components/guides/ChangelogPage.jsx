import React from 'react';
import DocsLayout from '../docs/DocsLayout';
import { useDocumentMetadata } from '../legal/useDocumentMetadata';
import { History, Wrench, ShieldCheck, Cpu, BookOpen } from 'lucide-react';

const RELEASES = [
  {
    date: '2026-12-09',
    tag: 'Web Utility & Knowledge Base',
    icon: BookOpen,
    title: 'Browser Audio Inspector Tool, Engineering Guides & Route Pre-Rendering',
    items: [
      'Launched the 100% client-side Audio Inspector & Bitrate Forensics Analyzer (/tools/audio-analyzer) powered by Web Audio API, Cooley-Tukey FFT spectral shelf estimation, and binary ID3v2/FLAC/RIFF header inspection.',
      'Published five technical engineering articles under /guides covering fake 320k MP3 detection, Opus/AAC/FLAC/WAV architecture, ID3v2/Vorbis metadata framing, DASH faststart muxing, and digital preservation.',
      'Implemented build-time static HTML pre-rendering so every public route serves unique <title>, <meta description>, canonical links, JSON-LD, and full readable DOM content on first byte.'
    ]
  },
  {
    date: '2026-11-25',
    tag: 'UI & Mobile Packaging',
    icon: Cpu,
    title: 'Download Hub Matrix, Carousel Filmstrip & Android Foreground Service',
    items: [
      'Aligned the 4-card Download Center (/download) across Windows Native Installer (.exe), Android APK (.apk), Windows Portable ZIP, and macOS Package (.zip) with OS auto-detection.',
      'Added multi-item social photo/carousel extraction (server/photoResolver.js) with in-memory PKZip batching and interactive lightbox gallery.',
      'Upgraded the standalone Android application with ConversionForegroundService, Scoped Storage MediaStore downloads, and R8 resource shrinking.'
    ]
  },
  {
    date: '2026-11-10',
    tag: 'Security & Platform Hardening',
    icon: ShieldCheck,
    title: 'SSRF Confinement, Path Validation & Desktop Electron Isolation',
    items: [
      'Added private IPv4/loopback/cloud metadata SSRF blocking and strict downloads directory containment for streaming and download endpoints.',
      'Replaced shell-string binary invocations in server/binManager.js with explicit argument arrays (execFileSync / spawn) and added concurrent conversion limits.',
      'Hardened Electron desktop isolation (contextIsolation, sandbox, hardware acceleration guard) and published formal Legal, Privacy, Copyright, and About documentation.'
    ]
  },
  {
    date: '2026-10-27',
    tag: 'v1.0.0 Initial Release',
    icon: Wrench,
    title: 'SonicWave Core Studio, Local 16-Stream Engine & Technical Docs',
    items: [
      'Released SonicWave v1.0.0 with local yt-dlp and FFmpeg 6.1.1 integration supporting 320 kbps MP3, M4A stream copy, FLAC, WAV, and 1080p MP4.',
      'Built SSE real-time progress reporting, HTTP 206 byte-range audio seeking, and automatic ID3 metadata & cover art embedding.',
      'Published Installation Guide (/install), Supported Platforms matrix (/supported-platforms), and Troubleshooting knowledge base (/troubleshooting).'
    ]
  }
];

export default function ChangelogPage({ onNavigate }) {
  useDocumentMetadata({
    title: 'Engineering Changelog & Release Notes | SonicWave',
    description: 'Track ongoing SonicWave updates, web audio utilities, technical articles, security hardening, and Windows, macOS, and Android engine releases.',
    canonical: 'https://ytmp-3-five.vercel.app/changelog'
  });

  const go = (e, view, path) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view, path);
    else window.location.href = path;
  };

  return (
    <DocsLayout activeTab="changelog" onNavigate={onNavigate}>
      <div className="legal-header-block">
        <div className="legal-eyebrow-tag">ONGOING CURATION &bull; RELEASE HISTORY &bull; MAINTENANCE LOG</div>
        <h1 className="legal-page-h1">Engineering Changelog &amp; Release Notes</h1>
        <p className="legal-effective-date">
          Continuous Maintenance Record &bull; Latest Revision: December 9, 2026
        </p>
      </div>

      <div className="legal-callout-card">
        <h2 className="legal-callout-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <History size={16} style={{ color: 'var(--cursor-primary-text)' }} aria-hidden="true" />
          <span>Active Project Maintenance</span>
        </h2>
        <p className="legal-callout-text" style={{ marginBottom: 0 }}>
          This changelog tracks verified updates across SonicWave&rsquo;s web tools, technical guides, security hardening, and cross-platform builds. Source history is publicly inspectable in our{' '}
          <a href="https://github.com/ANShKhare-ux/YTMP3" target="_blank" rel="noopener noreferrer">
            GitHub repository
          </a>.
        </p>
      </div>

      <section className="legal-section">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {RELEASES.map((rel) => {
            const Icon = rel.icon;
            return (
              <div key={rel.date} className="legal-card-box">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: 'var(--cursor-font-mono)', color: 'var(--cursor-primary-text)', fontWeight: 500 }}>
                    <Icon size={13} aria-hidden="true" />
                    {rel.tag}
                  </span>
                  <span style={{ fontSize: 12, fontFamily: 'var(--cursor-font-mono)', color: 'var(--cursor-ink-subtle)' }}>
                    {rel.date}
                  </span>
                </div>
                <h2 style={{ margin: '0 0 10px', fontSize: 18 }}>{rel.title}</h2>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {rel.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="legal-section">
        <h2>Explore Web Utilities &amp; Technical Articles</h2>
        <p>
          Try the{' '}
          <a href="/tools/audio-analyzer" onClick={(e) => go(e, 'audio-analyzer', '/tools/audio-analyzer')}>
            Browser Audio Inspector
          </a>{' '}
          or browse our{' '}
          <a href="/guides" onClick={(e) => go(e, 'guides', '/guides')}>
            Audio &amp; Media Engineering Guides
          </a>.
        </p>
      </section>
    </DocsLayout>
  );
}
