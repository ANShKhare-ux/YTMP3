// Cross-browser Apple-style Liquid Glass displacement-map generator & SVG filter
// Works across Chromium, Safari, and Firefox (quarter-symmetry SDF + fresh filter IDs).

let filterSeq = 0;

function rRectSDF(x, y, halfW, halfH, r) {
  const qx = Math.abs(x) - (halfW - r);
  const qy = Math.abs(y) - (halfH - r);
  const ax = Math.max(qx, 0);
  const ay = Math.max(qy, 0);
  return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - r;
}

/**
 * Generates a rounded-rect PNG displacement map using quarter-symmetry.
 * Neutral (128, 128) in the flat center; quadratic bend near the rim.
 */
export function generateLensMap({
  lensW,
  lensH,
  borderRadius = 12,
  scale = 8,
  curvature = 16,
  chroma = 1.2,
}) {
  const w = Math.max(16, Math.round(lensW));
  const h = Math.max(16, Math.round(lensH));
  const r = Math.min(borderRadius, Math.min(w, h) / 2);
  const halfW = w / 2;
  const halfH = h / 2;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { url: '', scale, chroma };

  const img = ctx.createImageData(w, h);
  const d = img.data;

  const put = (px, py, dx, dy) => {
    const i = (py * w + px) * 4;
    d[i] = 128 + dx;
    d[i + 1] = 128 + dy;
    d[i + 2] = 128;
    d[i + 3] = 255;
  };

  const maxX = Math.floor(halfW);
  const maxY = Math.floor(halfH);
  for (let y = 0; y <= maxY; y++) {
    for (let x = 0; x <= maxX; x++) {
      const cx = x - halfW;
      const cy = y - halfH;
      const dist = rRectSDF(cx, cy, halfW, halfH, r);
      const t = Math.max(0, 1 + dist / curvature);
      const falloff = t * t;
      const len = Math.hypot(cx, cy) || 1;
      const dx = Math.max(-127, Math.min(127, Math.round((-cx / len) * falloff * 127)));
      const dy = Math.max(-127, Math.min(127, Math.round((-cy / len) * falloff * 127)));

      const xR = w - 1 - x;
      const yB = h - 1 - y;
      put(x, y, dx, dy);
      put(xR, y, -dx, dy);
      put(x, yB, dx, -dy);
      put(xR, yB, -dx, -dy);
    }
  }

  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL('image/png'), scale, chroma };
}

/**
 * Applies an SVG feDisplacementMap glass filter to an element.
 * Mints a fresh unique filter id on every call so Safari never caches stale maps.
 * Returns a cleanup function that removes the injected SVG filter node.
 */
export function applyGlass(el, lens) {
  if (!el || typeof document === 'undefined') return () => {};
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    removeGlass(el);
    return () => {};
  }

  const { url, scale, chroma } = generateLensMap(lens);
  if (!url) return () => {};

  const id = `sw-glass-${filterSeq++}`;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.style.pointerEvents = 'none';

  const hasChroma = chroma > 0;
  svg.innerHTML = hasChroma
    ? `
      <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"
              filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href="${url}" result="map" preserveAspectRatio="none" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${(scale + chroma).toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" result="dispR" />
        <feColorMatrix in="dispR" type="matrix"
          values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rCh" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale.toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" result="dispG" />
        <feColorMatrix in="dispG" type="matrix"
          values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="gCh" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${Math.max(0, scale - chroma).toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" result="dispB" />
        <feColorMatrix in="dispB" type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bCh" />
        <feBlend in="rCh" in2="gCh" mode="screen" result="rgCh" />
        <feBlend in="rgCh" in2="bCh" mode="screen" />
      </filter>`
    : `
      <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"
              filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href="${url}" result="map" preserveAspectRatio="none" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale.toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" />
      </filter>`;

  document.body.appendChild(svg);
  const prevId = el.dataset.glassSvg;
  el.style.filter = `url(#${id})`;
  if (prevId) {
    document.getElementById(prevId)?.closest('svg')?.remove();
  }
  el.dataset.glassSvg = id;

  return () => removeGlass(el);
}

/**
 * Applies real backdrop lens refraction (feDisplacementMap + chroma) via backdrop-filter
 * in Chromium while preserving the CSS blur() fallback in Safari/Firefox.
 */
export function applyBackdropGlass(el, lens) {
  if (!el || typeof document === 'undefined') return () => {};
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    removeBackdropGlass(el);
    return () => {};
  }

  const { url, scale, chroma } = generateLensMap(lens);
  if (!url) return () => {};

  const id = `sw-backdrop-glass-${filterSeq++}`;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.style.pointerEvents = 'none';

  const hasChroma = chroma > 0;
  svg.innerHTML = hasChroma
    ? `
      <filter id="${id}" x="0%" y="0%" width="100%" height="100%"
              filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href="${url}" result="map" preserveAspectRatio="none" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${(scale + chroma).toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" result="dispR" />
        <feColorMatrix in="dispR" type="matrix"
          values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rCh" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale.toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" result="dispG" />
        <feColorMatrix in="dispG" type="matrix"
          values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="gCh" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${Math.max(0, scale - chroma).toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" result="dispB" />
        <feColorMatrix in="dispB" type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bCh" />
        <feBlend in="rCh" in2="gCh" mode="screen" result="rgCh" />
        <feBlend in="rgCh" in2="bCh" mode="screen" />
      </filter>`
    : `
      <filter id="${id}" x="0%" y="0%" width="100%" height="100%"
              filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href="${url}" result="map" preserveAspectRatio="none" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale.toFixed(2)}"
          xChannelSelector="R" yChannelSelector="G" />
      </filter>`;

  document.body.appendChild(svg);
  const prevId = el.dataset.glassBackdropSvg;
  const value = `url(#${id}) blur(1.5px) saturate(195%) brightness(1.08)`;
  el.style.backdropFilter = value;
  el.style.webkitBackdropFilter = value;
  if (prevId) {
    document.getElementById(prevId)?.closest('svg')?.remove();
  }
  el.dataset.glassBackdropSvg = id;

  return () => removeBackdropGlass(el);
}

export function removeBackdropGlass(el) {
  if (!el) return;
  const prevId = el.dataset.glassBackdropSvg;
  if (prevId) {
    document.getElementById(prevId)?.closest('svg')?.remove();
    delete el.dataset.glassBackdropSvg;
  }
  el.style.backdropFilter = '';
  el.style.webkitBackdropFilter = '';
}

export function removeGlass(el) {
  if (!el) return;
  const prevId = el.dataset.glassSvg;
  if (prevId) {
    document.getElementById(prevId)?.closest('svg')?.remove();
    delete el.dataset.glassSvg;
  }
  el.style.filter = '';
}
