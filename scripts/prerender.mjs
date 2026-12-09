import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const clientDir = path.join(rootDir, 'client');
const distDir = path.join(clientDir, 'dist');
const ssrOutDir = path.join(clientDir, '.ssr-tmp');

// Skip prerendering when desktop build swaps App.jsx with AppDesktop.jsx
const appBackupPath = path.join(clientDir, 'src', 'App.web.backup.jsx');
const appMainPath = path.join(clientDir, 'src', 'App.jsx');
if (fs.existsSync(appBackupPath) || !fs.readFileSync(appMainPath, 'utf8').includes('LandingPage')) {
  console.log('[PRERENDER] Desktop build detected; skipping static web route pre-rendering.');
  process.exit(0);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function findViteBin() {
  const candidates = [
    path.join(clientDir, 'node_modules', 'vite', 'bin', 'vite.js'),
    path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js')
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('Unable to locate vite/bin/vite.js');
  return found;
}

function applyRouteMetadata(templateHtml, routeHtml, meta) {
  let out = templateHtml;
  const escapedTitle = escapeHtml(meta.title);
  const escapedDesc = escapeHtml(meta.description);
  const escapedCanonical = escapeHtml(meta.canonical);

  out = out.replace('<div id="root"></div>', `<div id="root">${routeHtml}</div>`);
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapedDesc}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapedCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapedCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapedCanonical}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );

  if (meta.noindex) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, follow" />'
    );
    out = out.replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="googlebot" content="noindex, follow" />'
    );
  }

  // Strip the root homepage <noscript> fallback from pre-rendered HTML files since #root now contains full SSR markup
  out = out.replace(/<noscript>[\s\S]*?<\/noscript>/i, '<noscript><p>SonicWave works with JavaScript enabled for interactive controls.</p></noscript>');
  return out;
}

function writeRouteHtml(routePath, htmlContent) {
  const normalized = routePath === '/' ? '/index' : routePath.replace(/^\//, '');
  const outputPath = path.join(distDir, `${normalized}.html`);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, htmlContent, 'utf8');
}

async function run() {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('client/dist/index.html missing; run vite build first.');
  }

  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const viteBin = findViteBin();

  if (fs.existsSync(ssrOutDir)) {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }

  console.log('[PRERENDER] Building SSR bundle...');
  execFileSync(process.execPath, [viteBin, 'build', '--ssr', 'src/entry-server.jsx', '--outDir', '.ssr-tmp'], {
    cwd: clientDir,
    stdio: 'inherit'
  });

  try {
    const serverEntryPath = path.join(ssrOutDir, 'entry-server.js');
    const { renderRoute, STATIC_ROUTES } = await import(pathToFileURL(serverEntryPath).href);

    const routesToRender = [...STATIC_ROUTES, { path: '/404' }];
    for (const route of routesToRender) {
      const { html, meta } = renderRoute(route.path);
      const finalHtml = applyRouteMetadata(templateHtml, html, meta);
      writeRouteHtml(route.path, finalHtml);
      console.log(`[PRERENDER] Generated ${route.path} -> ${meta.title}`);
    }
    console.log(`[PRERENDER] Successfully pre-rendered ${routesToRender.length} routes.`);
  } finally {
    if (fs.existsSync(ssrOutDir)) {
      fs.rmSync(ssrOutDir, { recursive: true, force: true });
    }
  }
}

run().catch((err) => {
  console.error('[PRERENDER] Failed:', err);
  process.exit(1);
});
