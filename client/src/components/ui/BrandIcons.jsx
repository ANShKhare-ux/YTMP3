import React, { useEffect, useRef } from 'react';

/**
 * Flat 5-bar SonicWave acoustic mark without decorative tile or glow.
 */
export function BrandLogo({ size = 24 }) {
  return (
    <div className="cursor-brand-logo" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
        <rect x="2" y="10" width="2.5" height="4" rx="1.25" fill="#8e8e94" />
        <rect x="6.5" y="6" width="2.5" height="12" rx="1.25" fill="#ededed" />
        <rect x="11" y="3" width="2.5" height="18" rx="1.25" fill="#1ed760" />
        <rect x="15.5" y="7" width="2.5" height="10" rx="1.25" fill="#ededed" />
        <rect x="20" y="10" width="2.5" height="4" rx="1.25" fill="#8e8e94" />
      </svg>
    </div>
  );
}

export function WindowsIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.801" />
    </svg>
  );
}

export function AppleIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.66-1.09 1.73-.95 2.76.99.08 2.06-.51 2.68-1.26z" />
    </svg>
  );
}

export function AndroidIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4144 13.8533 8.082 12 8.082s-3.5902.3324-5.1368.8677L4.8409 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
    </svg>
  );
}

/**
 * Acoustic frequency envelope drawn as musical/signal glyphs (. : | ~ # b).
 * Pauses offscreen, caps DPR at 2, and freezes to a single frame under reduced motion.
 */
export function AudioGlyphField({ isPlaying = false }) {
  const canvasRef = useRef(null);
  const playingRef = useRef(isPlaying);
  playingRef.current = isPlaying;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chars = ['.', ':', '|', '~', '#', 'b'];
    const cell = 13;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let phase = 0;
    let raf = 0;
    let lastDraw = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(width / cell);
      rows = Math.floor(height / cell);
    };

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 13px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const midRow = rows / 2;
      for (let x = 0; x < cols; x++) {
        const nx = x / Math.max(1, cols - 1);
        const envelope = Math.sin(nx * Math.PI);
        const amp =
          (0.32 + 0.24 * Math.sin(nx * 5.2 + t) + 0.16 * Math.cos(nx * 11.4 - t * 1.4)) *
          envelope *
          (playingRef.current ? 1.15 : 0.92);
        const span = Math.max(1, amp * midRow);

        for (let y = 0; y < rows; y++) {
          const dist = Math.abs(y - midRow);
          if (dist > span) continue;
          const ratio = 1 - dist / span;
          const intensity = ratio * envelope;
          if (intensity < 0.08) continue;

          const charIndex = Math.min(chars.length - 1, Math.floor(intensity * chars.length));
          const isCrest = intensity > 0.64;
          ctx.fillStyle = isCrest ? '#1ed760' : intensity > 0.36 ? '#a1a1a6' : '#58585e';
          ctx.fillText(chars[charIndex], x * cell + cell / 2, y * cell + cell / 2);
        }
      }
    };

    resize();
    drawFrame(phase);

    if (reduced) {
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => {
      resize();
      drawFrame(phase);
    };
    window.addEventListener('resize', onResize);

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - lastDraw < 58) return;
      lastDraw = now;
      phase += playingRef.current ? 0.135 : 0.045;
      drawFrame(phase);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="sw-glyph-canvas" aria-hidden="true" />;
}
