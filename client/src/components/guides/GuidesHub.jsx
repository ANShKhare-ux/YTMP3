import React, { useState } from 'react';
import DocsLayout from '../docs/DocsLayout';
import { useDocumentMetadata } from '../legal/useDocumentMetadata';
import { ENGINEERING_GUIDES } from './guidesData';
import { BookOpen, Activity, ArrowRight, Clock, History } from 'lucide-react';

const CATEGORIES = ['All', 'Forensics', 'Audio Codecs', 'Metadata', 'Containers', 'Archiving'];

export default function GuidesHub({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useDocumentMetadata({
    title: 'Audio & Media Engineering Guides | SonicWave Knowledge Base',
    description: 'Original technical articles on MP3 spectral forensics, Opus vs AAC vs FLAC codecs, ID3v2/Vorbis metadata architecture, FFmpeg DASH muxing, and digital archiving.',
    canonical: 'https://ytmp-3-five.vercel.app/guides'
  });

  const filteredGuides = selectedCategory === 'All'
    ? ENGINEERING_GUIDES
    : ENGINEERING_GUIDES.filter((g) => g.category === selectedCategory);

  const go = (e, view, path) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view, path);
    else window.location.href = path;
  };

  return (
    <DocsLayout activeTab="guides" onNavigate={onNavigate}>
      <div className="legal-header-block">
        <div className="legal-eyebrow-tag">TECHNICAL KNOWLEDGE BASE &bull; AUDIO &amp; MEDIA ENGINEERING</div>
        <h1 className="legal-page-h1">Engineering Guides &amp; Reference Articles</h1>
        <p className="legal-effective-date">
          Authored by Ansh Khare &amp; SonicWave Contributors &bull; Updated December 2026
        </p>
      </div>

      {/* Interactive Tool Spotlight */}
      <div className="legal-callout-card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: '1 1 360px' }}>
          <h2 className="legal-callout-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={17} style={{ color: 'var(--cursor-primary-text)' }} aria-hidden="true" />
            <span>Interactive Tool: Browser Audio Inspector &amp; FFT Forensics</span>
          </h2>
          <p className="legal-callout-text" style={{ marginBottom: 0 }}>
            Test your MP3, WAV, FLAC, or M4A files directly in your browser. Inspect ID3v2 headers, measure peak/RMS dBFS, and detect upscaled 16 kHz frequency shelves with zero server uploads.
          </p>
        </div>
        <a
          href="/tools/audio-analyzer"
          className="cursor-button-primary cursor-btn-sm"
          onClick={(e) => go(e, 'audio-analyzer', '/tools/audio-analyzer')}
        >
          <span>Open Audio Analyzer</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }} role="group" aria-label="Filter guides by category">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="cursor-button-secondary cursor-btn-sm"
              style={{
                backgroundColor: active ? 'var(--cursor-ink)' : 'var(--cursor-surface-2)',
                color: active ? 'var(--cursor-canvas-deep)' : 'var(--cursor-ink-muted)',
                borderColor: active ? 'transparent' : 'var(--cursor-hairline)'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Guides List */}
      <section className="legal-section">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filteredGuides.map((guide) => (
            <article
              key={guide.slug}
              className="legal-card-box"
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 12, fontFamily: 'var(--cursor-font-mono)', color: 'var(--cursor-primary-text)', fontWeight: 500 }}>
                  {guide.category} &bull; Published {guide.publishedAt}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--cursor-ink-subtle)', fontFamily: 'var(--cursor-font-mono)' }}>
                  <Clock size={12} aria-hidden="true" />
                  {guide.readTime}
                </span>
              </div>

              <h2 style={{ margin: 0, fontSize: 19 }}>
                <a
                  href={`/guides/${guide.slug}`}
                  onClick={(e) => go(e, `guide-${guide.slug}`, `/guides/${guide.slug}`)}
                  style={{ color: 'var(--cursor-ink)', textDecoration: 'none' }}
                >
                  {guide.title}
                </a>
              </h2>

              <p style={{ margin: 0, color: 'var(--cursor-ink-muted)' }}>
                {guide.summary}
              </p>

              <div>
                <a
                  href={`/guides/${guide.slug}`}
                  onClick={(e) => go(e, `guide-${guide.slug}`, `/guides/${guide.slug}`)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 500 }}
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Read full guide</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Changelog & Ongoing Maintenance Link */}
      <section className="legal-section">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <h2 style={{ margin: '0 0 6px' }}>Ongoing Curation &amp; Release History</h2>
            <p style={{ margin: 0 }}>
              Review recent platform updates, security audits, web utilities, and documentation revisions.
            </p>
          </div>
          <a
            href="/changelog"
            className="cursor-button-secondary cursor-btn-sm"
            onClick={(e) => go(e, 'changelog', '/changelog')}
          >
            <History size={14} aria-hidden="true" />
            <span>View Engineering Changelog</span>
          </a>
        </div>
      </section>
    </DocsLayout>
  );
}
