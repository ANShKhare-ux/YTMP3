import React, { useState } from 'react';
import DocsLayout from '../docs/DocsLayout';
import { CONVERTER_GUIDES } from './converterData';
import { useDocumentMetadata } from '../legal/useDocumentMetadata';
import { triggerZipDownload } from '../DownloadSuccessModal';
import DownloadSuccessModal from '../DownloadSuccessModal';
import { WindowsIcon } from '../ui/BrandIcons';
import LiquidButton from '../LiquidButton';
import { PACKAGE_SPECS } from '../../utils/packageSpecs';
import {
  CheckCircle2,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export default function ConverterGuide({ slug = 'youtube-to-mp3', onNavigate }) {
  const guide = CONVERTER_GUIDES[slug] || CONVERTER_GUIDES['youtube-to-mp3'];
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  useDocumentMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    canonical: guide.canonical
  });

  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    triggerZipDownload();
    setIsDownloadModalOpen(true);
  };

  const handleGuideSwitch = (e, targetSlug) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(`convert-${targetSlug}`, `/convert/${targetSlug}`);
    } else {
      window.location.href = `/convert/${targetSlug}`;
    }
  };

  // Structured Data (HowTo & FAQPage)
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${guide.canonical}#article`,
        'headline': guide.title,
        'description': guide.metaDescription,
        'url': guide.canonical,
        'inLanguage': 'en-US',
        'publisher': {
          '@type': 'Organization',
          'name': 'SonicWave',
          'url': 'https://sonicwave.js.org/'
        }
      },
      {
        '@type': 'HowTo',
        '@id': `${guide.canonical}#howto`,
        'name': `How to convert with SonicWave: ${guide.title}`,
        'description': guide.summary,
        'step': guide.steps.map((s) => ({
          '@type': 'HowToStep',
          'position': s.step,
          'name': s.title,
          'text': s.text
        }))
      },
      {
        '@type': 'FAQPage',
        '@id': `${guide.canonical}#faq`,
        'mainEntity': guide.faqs.map((f) => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': f.a
          }
        }))
      }
    ]
  };

  return (
    <DocsLayout activeTab="converters" onNavigate={onNavigate}>
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Conversion Category Selector Tabs */}
      <nav className="converter-subnav" aria-label="Conversion Guide Switcher" style={{ marginBottom: 28, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {Object.values(CONVERTER_GUIDES).map((item) => {
          const isActive = item.slug === guide.slug;
          return (
            <a
              key={item.slug}
              href={`/convert/${item.slug}`}
              onClick={(e) => handleGuideSwitch(e, item.slug)}
              className={`cursor-button-secondary ${isActive ? 'active-guide-btn' : ''}`}
              style={{
                padding: '8px 16px',
                fontSize: 13,
                fontWeight: 500,
                borderRadius: 8,
                backgroundColor: isActive ? 'var(--cursor-ink)' : 'var(--cursor-surface-1)',
                color: isActive ? 'var(--cursor-canvas-deep)' : 'var(--cursor-ink-muted)',
                border: isActive ? '1px solid transparent' : '1px solid var(--cursor-hairline)'
              }}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.navLabel}
            </a>
          );
        })}
      </nav>

      {/* Page Header */}
      <div className="legal-header-block">
        <div className="legal-eyebrow-tag">{guide.eyebrow}</div>
        <h1 className="legal-page-h1">{guide.title}</h1>
        <p className="legal-effective-date">
          Official SonicWave Extraction Guide &bull; {guide.badge}
        </p>
      </div>

      {/* AI & Executive Citable Answer Box */}
      <div className="legal-callout-card">
        <h2 className="legal-callout-title" style={{ margin: '0 0 8px 0', fontSize: 15 }}>
          Direct Summary &bull; Citable Answer
        </h2>
        <p className="legal-callout-text" style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--cursor-ink)', margin: 0 }}>
          {guide.summary}
        </p>
      </div>

      {/* Lead Narrative */}
      <section className="legal-section" style={{ marginTop: 24 }}>
        <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--cursor-ink-muted)' }}>
          {guide.leadParagraph}
        </p>
      </section>

      {/* Action Banner Card */}
      <div
        style={{
          margin: '28px 0',
          padding: '24px',
          borderRadius: 12,
          border: '1px solid var(--cursor-hairline)',
          backgroundColor: 'var(--cursor-surface-2)',
          color: 'var(--cursor-ink)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: 18, fontWeight: 500, color: 'var(--cursor-ink)' }}>
              Convert locally on Windows
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--cursor-ink-muted)' }}>
              Portable {PACKAGE_SPECS.windowsZip.sizeLabel} ZIP &bull; Self-bootstrapping FFmpeg &bull; Ad-free desktop app
            </p>
          </div>
          <LiquidButton
            as="button"
            type="button"
            variant="primary"
            onClick={handleDownload}
          >
            <WindowsIcon size={16} />
            <span>Download SonicWave (.zip)</span>
          </LiquidButton>
        </div>
      </div>

      {/* Section 1: Technical Specifications */}
      <section className="legal-section">
        <h2>1. Engine &amp; Codec Specifications</h2>
        <p>
          SonicWave coordinates low-level <code>yt-dlp</code> stream retrieval and <code>FFmpeg 6.1.1</code> transcode pipelines to ensure acoustic purity:
        </p>

        <div style={{ overflowX: 'auto', margin: '20px 0' }}>
          <table className="legal-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--cursor-hairline-strong)', color: 'var(--cursor-ink)' }}>
                <th style={{ padding: '12px 14px', width: '35%' }}>Technical Property</th>
                <th style={{ padding: '12px 14px' }}>SonicWave Implementation</th>
              </tr>
            </thead>
            <tbody>
              {guide.techSpecs.map((spec, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 600, color: 'var(--cursor-ink)' }}>
                    {spec.label}
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--cursor-ink-muted, #cbd5e1)' }}>
                    <code>{spec.value}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: SonicWave vs Cloud Web Converters */}
      <section className="legal-section">
        <h2>2. Benchmark Comparison: SonicWave vs. Cloud Web Converters</h2>
        <p>
          Why discerning audio engineers, music producers, and video creators avoid cloud-based converter websites:
        </p>

        <div style={{ overflowX: 'auto', margin: '20px 0' }}>
          <table className="legal-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--cursor-hairline-strong)', color: 'var(--cursor-ink)' }}>
                <th style={{ padding: '12px 14px' }}>Feature / Capability</th>
                <th style={{ padding: '12px 14px', color: 'var(--cursor-semantic-success)' }}>
                  SonicWave (Local)
                </th>
                <th style={{ padding: '12px 14px', color: 'var(--cursor-ink-subtle)' }}>
                  Typical Web Converters
                </th>
              </tr>
            </thead>
            <tbody>
              {guide.comparison.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--cursor-hairline)' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 500, color: 'var(--cursor-ink)' }}>
                    {row.feature}
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--cursor-ink)', fontWeight: 500 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <CheckCircle2 size={16} strokeWidth={1.5} color="var(--cursor-semantic-success)" aria-hidden="true" />
                      <span>{row.sonicWave}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--cursor-ink-subtle)' }}>
                    {row.cloud}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Step-by-Step Conversion Walkthrough */}
      <section className="legal-section">
        <h2>3. Step-by-Step Conversion Tutorial</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
          {guide.steps.map((st) => (
            <div
              key={st.step}
              style={{
                display: 'flex',
                gap: 16,
                padding: '16px 20px',
                borderRadius: 10,
                border: '1px solid var(--cursor-hairline)',
                backgroundColor: 'var(--cursor-surface-2)'
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  backgroundColor: 'var(--cursor-surface-2)',
                  border: '1px solid var(--cursor-hairline-strong)',
                  color: 'var(--cursor-primary-text)',
                  fontFamily: 'var(--cursor-font-mono)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 500,
                  fontSize: 14,
                  flexShrink: 0
                }}
              >
                {st.step}
              </div>
              <div>
                <h3 style={{ margin: '0 0 6px 0', fontSize: 15, fontWeight: 500, color: 'var(--cursor-ink)' }}>
                  {st.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--cursor-ink-muted)', lineHeight: 1.55 }}>
                  {st.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Frequently Asked Questions */}
      <section className="legal-section">
        <h2>4. Frequently Asked Questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
          {guide.faqs.map((faq, idx) => (
            <details
              key={idx}
              className="legal-faq-item"
              style={{
                border: '1px solid var(--cursor-hairline)',
                borderRadius: 8,
                padding: '16px',
                backgroundColor: 'var(--cursor-surface-2)'
              }}
            >
              <summary
                style={{
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontSize: 15,
                  color: 'var(--cursor-ink)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <HelpCircle size={16} strokeWidth={1.5} color="var(--cursor-primary-text)" aria-hidden="true" />
                <span>{faq.q}</span>
              </summary>
              <p
                style={{
                  margin: '12px 0 0 24px',
                  fontSize: 14,
                  color: 'var(--cursor-ink-muted)',
                  lineHeight: 1.6
                }}
              >
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Cross-linking to other guides */}
      <section className="legal-section" style={{ borderTop: '1px solid var(--cursor-hairline)', paddingTop: 28, marginTop: 36 }}>
        <h2>Explore More Conversion Guides</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginTop: 16 }}>
          {Object.values(CONVERTER_GUIDES)
            .filter((g) => g.slug !== guide.slug)
            .map((other) => (
              <a
                key={other.slug}
                href={`/convert/${other.slug}`}
                onClick={(e) => handleGuideSwitch(e, other.slug)}
                style={{
                  padding: '16px',
                  borderRadius: 8,
                  border: '1px solid var(--cursor-hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  backgroundColor: 'var(--cursor-surface-2)',
                  color: 'var(--cursor-ink)'
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{other.navLabel}</div>
                  <div style={{ fontSize: 12, color: 'var(--cursor-ink-subtle)' }}>{other.badge}</div>
                </div>
                <ArrowRight size={14} strokeWidth={1.5} color="var(--cursor-ink-subtle)" aria-hidden="true" />
              </a>
            ))}
        </div>
      </section>

      {/* Download Success Dialog */}
      <DownloadSuccessModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        onNavigate={onNavigate}
      />
    </DocsLayout>
  );
}
