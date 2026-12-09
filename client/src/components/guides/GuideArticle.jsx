import React from 'react';
import DocsLayout from '../docs/DocsLayout';
import { useDocumentMetadata } from '../legal/useDocumentMetadata';
import { ENGINEERING_GUIDES } from './guidesData';
import { ArrowLeft, ArrowRight, Clock, User } from 'lucide-react';

export default function GuideArticle({ slug, onNavigate }) {
  const guide = ENGINEERING_GUIDES.find((g) => g.slug === slug) || ENGINEERING_GUIDES[0];
  const related = ENGINEERING_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  useDocumentMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    canonical: guide.canonical
  });

  const go = (e, view, path) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view, path);
    else window.location.href = path;
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: guide.title,
    description: guide.metaDescription,
    url: guide.canonical,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      '@type': 'Person',
      name: guide.author
    },
    publisher: {
      '@type': 'Organization',
      name: 'SonicWave',
      url: 'https://ytmp-3-five.vercel.app/'
    }
  };

  return (
    <DocsLayout activeTab="guides" onNavigate={onNavigate}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={{ marginBottom: 20 }}>
        <a
          href="/guides"
          onClick={(e) => go(e, 'guides', '/guides')}
          className="cursor-button-secondary cursor-btn-sm"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>All Engineering Guides</span>
        </a>
      </div>

      <header className="legal-header-block">
        <div className="legal-eyebrow-tag">{guide.category.toUpperCase()} &bull; TECHNICAL ARTICLE</div>
        <h1 className="legal-page-h1">{guide.title}</h1>
        <p className="legal-effective-date" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <User size={12} aria-hidden="true" /> {guide.author}
          </span>
          <span>Published {guide.publishedAt}</span>
          <span>Updated {guide.updatedAt}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Clock size={12} aria-hidden="true" /> {guide.readTime}
          </span>
        </p>
      </header>

      <div className="legal-callout-card">
        <h2 className="legal-callout-title">Key Engineering Takeaway</h2>
        <p className="legal-callout-text" style={{ marginBottom: 0 }}>
          {guide.summary}
        </p>
      </div>

      {guide.sections.map((section, idx) => (
        <section key={idx} className="legal-section">
          <h2>{idx + 1}. {section.heading}</h2>
          {section.paragraphs.map((p, pIdx) => (
            <p key={pIdx}>{p}</p>
          ))}
          {section.table && (
            <div style={{ overflowX: 'auto', margin: '16px 0' }}>
              <table className="legal-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13.5 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--cursor-hairline-strong)', color: 'var(--cursor-ink)' }}>
                    {section.table.headers.map((h) => (
                      <th key={h} style={{ padding: '10px 12px' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          style={{
                            padding: '10px 12px',
                            color: cIdx === 0 ? 'var(--cursor-ink)' : 'var(--cursor-ink-muted)',
                            fontWeight: cIdx === 0 ? 500 : 400
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.code && (
            <pre
              style={{
                backgroundColor: 'var(--cursor-canvas-deep)',
                color: 'var(--cursor-ink)',
                padding: '14px 16px',
                borderRadius: 8,
                fontSize: 12.5,
                fontFamily: 'var(--cursor-font-mono)',
                border: '1px solid var(--cursor-hairline)',
                overflowX: 'auto',
                margin: '12px 0 0'
              }}
            >
              <code>{section.code}</code>
            </pre>
          )}
        </section>
      ))}

      {/* Next Step: Browser Tool CTA + Related Articles */}
      <section className="legal-section">
        <h2>Try It Yourself in the Browser</h2>
        <p>
          Inspect any audio file&rsquo;s ID3 tags, PCM dynamics, and spectral frequency shelf locally using the{' '}
          <a href="/tools/audio-analyzer" onClick={(e) => go(e, 'audio-analyzer', '/tools/audio-analyzer')}>
            SonicWave Browser Audio Inspector
          </a>{' '}
          with zero uploads.
        </p>

        <h3 style={{ marginTop: 24 }}>Related Engineering Guides</h3>
        <div className="legal-grid-two" style={{ marginTop: 12 }}>
          {related.map((item) => (
            <a
              key={item.slug}
              href={`/guides/${item.slug}`}
              onClick={(e) => go(e, `guide-${item.slug}`, `/guides/${item.slug}`)}
              className="legal-card-box"
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}
            >
              <span style={{ fontSize: 11.5, fontFamily: 'var(--cursor-font-mono)', color: 'var(--cursor-primary-text)' }}>
                {item.category} &bull; {item.readTime}
              </span>
              <strong style={{ color: 'var(--cursor-ink)', fontSize: 14.5 }}>{item.title}</strong>
              <span style={{ fontSize: 12.5, color: 'var(--cursor-ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Read article <ArrowRight size={12} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </DocsLayout>
  );
}
