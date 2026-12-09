const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');

test('workspace - root package.json configuration', () => {
  const rootPkgPath = path.join(rootDir, 'package.json');
  assert.ok(fs.existsSync(rootPkgPath), 'Root package.json must exist');
  const pkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'));
  assert.strictEqual(pkg.name, 'ytmp3-converter');
  assert.strictEqual(pkg.license, 'MIT');
  assert.deepStrictEqual(pkg.workspaces, ['client', 'server']);
  assert.ok(pkg.scripts.start, 'Root start script must be defined');
  assert.ok(pkg.scripts.build, 'Root build script must be defined');
  assert.ok(pkg.scripts.test, 'Root test script must be defined');
});

test('workspace - client package.json configuration', () => {
  const clientPkgPath = path.join(rootDir, 'client', 'package.json');
  assert.ok(fs.existsSync(clientPkgPath), 'Client package.json must exist');
  const pkg = JSON.parse(fs.readFileSync(clientPkgPath, 'utf8'));
  assert.strictEqual(pkg.type, 'module', 'Client should be ESM');
  assert.ok(pkg.dependencies.react, 'React must be in client dependencies');
  assert.ok(pkg.devDependencies.vite, 'Vite must be in devDependencies');
});

test('workspace - server package.json configuration', () => {
  const serverPkgPath = path.join(rootDir, 'server', 'package.json');
  assert.ok(fs.existsSync(serverPkgPath), 'Server package.json must exist');
  const pkg = JSON.parse(fs.readFileSync(serverPkgPath, 'utf8'));
  assert.strictEqual(pkg.name, 'ytmp3-server');
  assert.strictEqual(pkg.license, 'MIT');
  assert.ok(pkg.dependencies.express, 'Express must be in server dependencies');
  assert.ok(pkg.dependencies.cors, 'CORS must be in server dependencies');
});

test('workspace - vercel.json configuration', () => {
  const vercelPath = path.join(rootDir, 'vercel.json');
  assert.ok(fs.existsSync(vercelPath), 'vercel.json must exist');
  const config = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  assert.strictEqual(config.outputDirectory, 'client/dist');
  assert.strictEqual(config.framework, 'vite');
});

test('workspace - packaging script scripts/package-desktop.mjs exists', () => {
  const scriptPath = path.join(rootDir, 'scripts', 'package-desktop.mjs');
  assert.ok(fs.existsSync(scriptPath), 'Desktop packaging script must exist');
});

test('workspace - GitHub Actions CI workflow exists', () => {
  const ciPath = path.join(rootDir, '.github', 'workflows', 'test.yml');
  assert.ok(fs.existsSync(ciPath), 'GitHub Actions workflow file must exist');
  const content = fs.readFileSync(ciPath, 'utf8');
  assert.ok(content.includes('npm test'), 'CI workflow must execute npm test');
});

test('workspace - LICENSE file exists', () => {
  const licensePath = path.join(rootDir, 'LICENSE');
  assert.ok(fs.existsSync(licensePath), 'LICENSE file must exist');
});

test('workspace - legal & support pages and sitemap integrity', () => {
  const legalFiles = [
    'AboutUs.jsx',
    'PrivacyPolicy.jsx',
    'TermsOfUse.jsx',
    'CopyrightPolicy.jsx',
    'ContactSupport.jsx',
    'LegalLayout.jsx',
    'useDocumentMetadata.js'
  ];
  for (const f of legalFiles) {
    const filePath = path.join(rootDir, 'client', 'src', 'components', 'legal', f);
    assert.ok(fs.existsSync(filePath), `Legal component ${f} must exist`);
  }

  const sitemapPath = path.join(rootDir, 'client', 'public', 'sitemap.xml');
  assert.ok(fs.existsSync(sitemapPath), 'sitemap.xml must exist');
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  assert.ok(sitemapContent.includes('/about'), 'sitemap.xml must include /about');
  assert.ok(sitemapContent.includes('/privacy'), 'sitemap.xml must include /privacy');
  assert.ok(sitemapContent.includes('/terms'), 'sitemap.xml must include /terms');
  assert.ok(sitemapContent.includes('/copyright-acceptable-use'), 'sitemap.xml must include /copyright-acceptable-use');
  assert.ok(sitemapContent.includes('/contact'), 'sitemap.xml must include /contact');
  assert.ok(sitemapContent.includes('/install'), 'sitemap.xml must include /install');
  assert.ok(sitemapContent.includes('/supported-platforms'), 'sitemap.xml must include /supported-platforms');
  assert.ok(sitemapContent.includes('/troubleshooting'), 'sitemap.xml must include /troubleshooting');
});

test('workspace - documentation pages and routing integrity', () => {
  const docsFiles = [
    'InstallGuide.jsx',
    'SupportedPlatforms.jsx',
    'TroubleshootingGuide.jsx',
    'DocsLayout.jsx'
  ];
  for (const f of docsFiles) {
    const filePath = path.join(rootDir, 'client', 'src', 'components', 'docs', f);
    assert.ok(fs.existsSync(filePath), `Documentation component ${f} must exist`);
  }

  // Verify App.jsx router includes docs routes
  const appJsx = fs.readFileSync(path.join(rootDir, 'client', 'src', 'App.jsx'), 'utf8');
  assert.ok(appJsx.includes("pathname === '/about'"), 'App.jsx must route /about');
  assert.ok(appJsx.includes("pathname === '/install'"), 'App.jsx must route /install');
  assert.ok(appJsx.includes("pathname === '/supported-platforms'"), 'App.jsx must route /supported-platforms');
  assert.ok(appJsx.includes("pathname === '/troubleshooting'"), 'App.jsx must route /troubleshooting');

  // Verify pre-rendered index.html includes links to docs in header and footer
  const indexHtml = fs.readFileSync(path.join(rootDir, 'client', 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('href="/about"'), 'index.html must link to /about');
  assert.ok(indexHtml.includes('href="/install"'), 'index.html must link to /install');
  assert.ok(indexHtml.includes('href="/supported-platforms"'), 'index.html must link to /supported-platforms');
  assert.ok(indexHtml.includes('href="/troubleshooting"'), 'index.html must link to /troubleshooting');
  assert.ok(indexHtml.includes('<nav aria-label="Documentation and Legal Links">'), 'index.html must contain pre-rendered footer links');
});

test('workspace - favicon suite and social share assets integrity', () => {
  const publicDir = path.join(rootDir, 'client', 'public');
  const favIco = path.join(publicDir, 'favicon.ico');
  const fav96 = path.join(publicDir, 'favicon-96.png');
  const appleTouch = path.join(publicDir, 'apple-touch-icon.png');
  const ogShare = path.join(publicDir, 'og', 'sonicwave-share.png');
  const ogLegacy = path.join(publicDir, 'og-image.png');

  assert.ok(fs.existsSync(favIco), 'favicon.ico must exist');
  assert.ok(fs.existsSync(fav96), 'favicon-96.png must exist');
  assert.ok(fs.existsSync(appleTouch), 'apple-touch-icon.png must exist');
  assert.ok(fs.existsSync(ogShare), 'og/sonicwave-share.png must exist');
  assert.ok(fs.existsSync(ogLegacy), 'og-image.png must exist for backwards compatibility');

  // Verify non-empty files (> 1 KB)
  assert.ok(fs.statSync(favIco).size > 1024, 'favicon.ico must be a populated ICO bundle');
  assert.ok(fs.statSync(fav96).size > 1024, 'favicon-96.png must have valid non-empty image data');
  assert.ok(fs.statSync(appleTouch).size > 1024, 'apple-touch-icon.png must have valid non-empty image data');
  assert.ok(fs.statSync(ogShare).size > 50000, 'sonicwave-share.png must have valid rich preview data');

  // Verify PNG dimensions from IHDR header
  function readPngDimensions(filePath) {
    const buf = fs.readFileSync(filePath);
    assert.strictEqual(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${filePath} must be valid PNG`);
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  assert.deepStrictEqual(readPngDimensions(fav96), { width: 96, height: 96 }, 'favicon-96.png must be 96x96');
  assert.deepStrictEqual(readPngDimensions(appleTouch), { width: 180, height: 180 }, 'apple-touch-icon.png must be 180x180');
  assert.deepStrictEqual(readPngDimensions(ogShare), { width: 1200, height: 630 }, 'sonicwave-share.png must be 1200x630');

  // Verify favicon.ico directory entry count
  const icoBuf = fs.readFileSync(favIco);
  assert.strictEqual(icoBuf.readUInt16LE(0), 0, 'ICO reserved must be 0');
  assert.strictEqual(icoBuf.readUInt16LE(2), 1, 'ICO type must be 1 (icon)');
  const imageCount = icoBuf.readUInt16LE(4);
  assert.strictEqual(imageCount, 3, 'favicon.ico must contain 3 embedded resolutions (16, 32, 48)');

  // Verify HTML metadata links
  const indexHtml = fs.readFileSync(path.join(rootDir, 'client', 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('href="/favicon.ico"'), 'index.html must link favicon.ico');
  assert.ok(indexHtml.includes('href="/favicon-96.png"'), 'index.html must link favicon-96.png');
  assert.ok(indexHtml.includes('href="/apple-touch-icon.png"'), 'index.html must link apple-touch-icon.png');
  assert.ok(indexHtml.includes('/og/sonicwave-share.png'), 'index.html must point Open Graph to sonicwave-share.png');
});

test('workspace - download success dialogbox component and trigger integration', () => {
  const modalPath = path.join(rootDir, 'client', 'src', 'components', 'DownloadSuccessModal.jsx');
  assert.ok(fs.existsSync(modalPath), 'DownloadSuccessModal.jsx must exist in client components');

  const modalSrc = fs.readFileSync(modalPath, 'utf8');
  assert.ok(modalSrc.includes('export function triggerZipDownload'), 'must export triggerZipDownload helper');
  assert.ok(modalSrc.includes('export default function DownloadSuccessModal'), 'must export DownloadSuccessModal component');
  assert.ok(modalSrc.includes('Download Started!'), 'modal must contain Download Started header');
  assert.ok(!modalSrc.includes('Quick Setup Guide'), 'modal must omit removed Quick Setup Guide section');
  assert.ok(!modalSrc.includes('Quick Android Setup Guide'), 'modal must omit removed Quick Android Setup Guide section');
  assert.ok(modalSrc.includes('Windows Defender'), 'modal must provide SmartScreen guidance');

  // Verify LandingPage.jsx integration
  const landingSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'LandingPage.jsx'), 'utf8');
  assert.ok(landingSrc.includes('DownloadSuccessModal'), 'LandingPage must import and render DownloadSuccessModal');
  assert.ok(landingSrc.includes('isDownloadSuccessOpen'), 'LandingPage must track isDownloadSuccessOpen state');
  assert.ok(landingSrc.includes('triggerZipDownload'), 'LandingPage must use triggerZipDownload');

  // Verify DocsLayout and LegalLayout integration
  const docsLayoutSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'docs', 'DocsLayout.jsx'), 'utf8');
  assert.ok(docsLayoutSrc.includes('DownloadSuccessModal'), 'DocsLayout must integrate DownloadSuccessModal');
  const legalLayoutSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'legal', 'LegalLayout.jsx'), 'utf8');
  assert.ok(legalLayoutSrc.includes('DownloadSuccessModal'), 'LegalLayout must integrate DownloadSuccessModal');
});

test('workspace - custom 404 error page and routing fallback integrity', () => {
  const notFoundPath = path.join(rootDir, 'client', 'src', 'components', 'NotFound.jsx');
  assert.ok(fs.existsSync(notFoundPath), 'NotFound.jsx must exist in client components');

  const notFoundSrc = fs.readFileSync(notFoundPath, 'utf8');
  assert.ok(notFoundSrc.includes('export default function NotFound'), 'must export NotFound component');
  assert.ok(notFoundSrc.includes('404'), 'must display 404 code');
  assert.ok(notFoundSrc.includes('Audio Frequency Lost'), 'must include audio/frequency themed 404 copy');
  assert.ok(notFoundSrc.includes('DESTINATION_CARDS'), 'must render quick navigation cards');

  // Verify App.jsx router fallback to NotFound
  const appSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'App.jsx'), 'utf8');
  assert.ok(appSrc.includes("import NotFound from './components/NotFound'"), 'App.jsx must import NotFound');
  assert.ok(appSrc.includes("currentView === 'not-found'"), 'App.jsx must route to not-found view');
  assert.ok(appSrc.includes("return 'not-found'"), 'App.jsx getInitialRoute must return not-found for unknown paths');

  // Verify static 404.html fallback
  const static404Path = path.join(rootDir, 'client', 'public', '404.html');
  assert.ok(fs.existsSync(static404Path), 'client/public/404.html must exist as static host fallback');
  const static404Src = fs.readFileSync(static404Path, 'utf8');
  assert.ok(static404Src.includes('404'), 'static 404 must contain 404');
  assert.ok(static404Src.includes('noindex'), 'static 404 must have noindex');
});

test('workspace - converter studio AppDesktop integration and launcher integrity', () => {
  // 1. Verify AppDesktop.jsx exists and exports App
  const appDesktopPath = path.join(rootDir, 'client', 'src', 'AppDesktop.jsx');
  assert.ok(fs.existsSync(appDesktopPath), 'client/src/AppDesktop.jsx must exist');
  const appDesktopSrc = fs.readFileSync(appDesktopPath, 'utf8');
  assert.ok(appDesktopSrc.includes('export default function App'), 'AppDesktop.jsx must export App component');
  assert.ok(
    appDesktopSrc.includes('AbortController') && appDesktopSrc.includes("window.addEventListener('online'"),
    'AppDesktop.jsx must implement adaptive health polling and online/focus auto-reconnect'
  );
  assert.ok(
    appDesktopSrc.includes('Engine Disconnected') && appDesktopSrc.includes('onClick={checkStatus}'),
    'AppDesktop.jsx must render clickable offline reconnect controls in the header and alert banner'
  );

  // 2. Verify App.jsx is cleanly decoupled from AppDesktop (web is pure landing & marketing portal)
  const appSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'App.jsx'), 'utf8');
  assert.strictEqual(appSrc.includes('AppDesktop'), false, 'App.jsx must not bundle AppDesktop on the website');
  assert.ok(appSrc.includes('/landing'), 'App.jsx must support explicit /landing routing');
  assert.ok(
    appSrc.includes("pathname === '/' || pathname === ''") && appSrc.includes("return 'landing'"),
    'App.jsx must route root path to landing website by default'
  );

  // 3. Verify start.bat targets website URL and checks backend deps safely
  const startBat = fs.readFileSync(path.join(rootDir, 'start.bat'), 'utf8');
  assert.ok(startBat.includes('http://localhost:5173'), 'start.bat must target http://localhost:5173 website route');
  assert.ok(startBat.includes('BACKEND_DEPS'), 'start.bat must verify backend dependencies without redundant installs');

  // 4. Verify server/index.js syntax validity and SSE cancellation support
  const serverIndexPath = path.join(rootDir, 'server', 'index.js');
  assert.ok(fs.existsSync(serverIndexPath), 'server/index.js must exist');
  const serverIndexSrc = fs.readFileSync(serverIndexPath, 'utf8');
  assert.doesNotThrow(() => {
    new Function(serverIndexSrc.replace(/^#!.*\n/, ''));
  }, 'server/index.js must have valid JavaScript syntax');
  assert.ok(serverIndexSrc.includes("job.status === 'cancelled'"), 'server/index.js must clean up SSE stream on job cancellation');
});

test('workspace - AI-SEO machine-readable files and programmatic conversion guides integrity', () => {
  // 1. Verify pricing.md
  const pricingPath = path.join(rootDir, 'client', 'public', 'pricing.md');
  assert.ok(fs.existsSync(pricingPath), 'client/public/pricing.md must exist');
  const pricingContent = fs.readFileSync(pricingPath, 'utf8');
  assert.ok(pricingContent.includes('$0.00'), 'pricing.md must specify $0.00 pricing tier');
  assert.ok(pricingContent.includes('SonicWave'), 'pricing.md must reference SonicWave');

  // 2. Verify llms.txt enhancements
  const llmsPath = path.join(rootDir, 'client', 'public', 'llms.txt');
  assert.ok(fs.existsSync(llmsPath), 'client/public/llms.txt must exist');
  const llmsContent = fs.readFileSync(llmsPath, 'utf8');
  assert.ok(llmsContent.includes('/pricing.md'), 'llms.txt must link to /pricing.md');
  assert.ok(llmsContent.includes('/tools/audio-analyzer'), 'llms.txt must link to /tools/audio-analyzer');
  assert.ok(llmsContent.includes('/tools/audio-editor'), 'llms.txt must link to /tools/audio-editor');
  assert.ok(llmsContent.includes('/guides'), 'llms.txt must link to /guides');

  // 3. Verify robots.txt AI bots
  const robotsPath = path.join(rootDir, 'client', 'public', 'robots.txt');
  assert.ok(fs.existsSync(robotsPath), 'client/public/robots.txt must exist');
  const robotsContent = fs.readFileSync(robotsPath, 'utf8');
  assert.ok(robotsContent.includes('GPTBot'), 'robots.txt must allow GPTBot');
  assert.ok(robotsContent.includes('ChatGPT-User'), 'robots.txt must allow ChatGPT-User');
  assert.ok(robotsContent.includes('PerplexityBot'), 'robots.txt must allow PerplexityBot');
  assert.ok(robotsContent.includes('ClaudeBot'), 'robots.txt must allow ClaudeBot');

  // 4. Verify engineering guides and web tools exist
  const guideDataPath = path.join(rootDir, 'client', 'src', 'components', 'guides', 'guidesData.js');
  const guideArticlePath = path.join(rootDir, 'client', 'src', 'components', 'guides', 'GuideArticle.jsx');
  assert.ok(fs.existsSync(guideDataPath), 'guidesData.js must exist');
  assert.ok(fs.existsSync(guideArticlePath), 'GuideArticle.jsx must exist');

  // 5. Verify sitemap.xml covers web tools & engineering guides while excluding /convert/* pages
  const sitemapPath = path.join(rootDir, 'client', 'public', 'sitemap.xml');
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  assert.ok(sitemapContent.includes('/tools/audio-analyzer'), 'sitemap.xml must include /tools/audio-analyzer');
  assert.ok(sitemapContent.includes('/tools/audio-editor'), 'sitemap.xml must include /tools/audio-editor');
  assert.ok(sitemapContent.includes('/guides/mp3-320kbps-vs-128kbps-spectral-analysis'), 'sitemap.xml must include engineering guide articles');
  assert.strictEqual(sitemapContent.includes('/convert/youtube-to-mp3'), false, 'sitemap.xml must exclude /convert/youtube-to-mp3');

  // 6. Verify App.jsx router handles web tools, guides, and /convert redirect fallback
  const appJsx = fs.readFileSync(path.join(rootDir, 'client', 'src', 'App.jsx'), 'utf8');
  assert.ok(appJsx.includes('/tools/audio-analyzer'), 'App.jsx must route /tools/audio-analyzer');
  assert.ok(appJsx.includes('/tools/audio-editor'), 'App.jsx must route /tools/audio-editor');
  assert.ok(appJsx.includes("pathname.startsWith('/convert')"), 'App.jsx must fall back /convert routes to guides');

  // 7. Verify index.html includes pre-rendered crawlable links
  const indexHtml = fs.readFileSync(path.join(rootDir, 'client', 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('href="/tools/audio-analyzer"'), 'index.html must link to /tools/audio-analyzer');
  assert.ok(indexHtml.includes('href="/tools/audio-editor"'), 'index.html must link to /tools/audio-editor');
  assert.ok(indexHtml.includes('href="/pricing.md"'), 'index.html must link to /pricing.md');
});

test('workspace - standalone Android APK package and download routing integrity', () => {
  const apkPublicPath = path.join(rootDir, 'client', 'public', 'SonicWave.apk');
  assert.ok(fs.existsSync(apkPublicPath), 'client/public/SonicWave.apk must exist');
  const apkSize = fs.statSync(apkPublicPath).size;
  assert.ok(apkSize > 10 * 1024 * 1024, 'SonicWave.apk must contain full embedded engine (> 10MB)');
  assert.ok(apkSize < 100 * 1024 * 1024, 'SonicWave.apk must be under 100MB to allow GitHub and Vercel hosting');

  // Verify DownloadSuccessModal export and integration
  const modalSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'DownloadSuccessModal.jsx'), 'utf8');
  assert.ok(modalSrc.includes('export function triggerApkDownload()'), 'DownloadSuccessModal must export triggerApkDownload');
  assert.ok(modalSrc.includes('SonicWave.apk'), 'DownloadSuccessModal must reference SonicWave.apk');
  assert.ok(
    modalSrc.includes('if (isApk) triggerApkDownload();'),
    'DownloadSuccessModal retry link must handle isApk by invoking triggerApkDownload()'
  );
  assert.ok(
    modalSrc.includes('else if (isMac) triggerMacZipDownload();'),
    'DownloadSuccessModal retry link must handle isMac by invoking triggerMacZipDownload()'
  );

  // Verify LandingPage integration
  const landingSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'LandingPage.jsx'), 'utf8');
  assert.ok(landingSrc.includes('triggerApkDownload'), 'LandingPage must import triggerApkDownload');
  assert.ok(landingSrc.includes('handleDownloadApk'), 'LandingPage must define handleDownloadApk');
  assert.ok(landingSrc.includes('/SonicWave.apk'), 'LandingPage must link to /SonicWave.apk');

  // Verify InstallGuide integration
  const installGuideSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'docs', 'InstallGuide.jsx'), 'utf8');
  assert.ok(installGuideSrc.includes('Method 4: Android Standalone App (.apk)'), 'InstallGuide must explain Android installation');
  assert.ok(installGuideSrc.includes('SonicWave.apk'), 'InstallGuide must reference SonicWave.apk');

  // Verify Android Manifest configuration
  const manifestPath = path.join(rootDir, 'android-app', 'app', 'src', 'main', 'AndroidManifest.xml');
  assert.ok(fs.existsSync(manifestPath), 'Android Manifest must exist');
  const manifestSrc = fs.readFileSync(manifestPath, 'utf8');
  assert.ok(manifestSrc.includes('android.intent.action.MAIN'), 'Manifest must declare MAIN action');
  assert.ok(manifestSrc.includes('android.intent.action.SEND'), 'Manifest must declare SEND action for Share Sheet');
  assert.ok(!manifestSrc.includes('ConversionService'), 'Manifest must not declare non-existent ConversionService');
  assert.ok(!manifestSrc.match(/<application[^>]*android:windowSoftInputMode/), 'Manifest must not declare windowSoftInputMode on <application>');
  assert.ok(manifestSrc.match(/<activity[^>]*android:windowSoftInputMode="adjustResize"/), 'MainActivity must declare windowSoftInputMode="adjustResize"');

  // Verify packaging script and package.json integration
  const buildScriptPath = path.join(rootDir, 'scripts', 'build-android-apk.mjs');
  assert.ok(fs.existsSync(buildScriptPath), 'scripts/build-android-apk.mjs must exist');
  const packageJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  assert.ok(packageJson.scripts['package:apk'], 'package.json must contain package:apk script');

  // Verify troubleshooting and metadata synchronization
  const troubleSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'docs', 'TroubleshootingGuide.jsx'), 'utf8');
  assert.ok(troubleSrc.includes('Android Sideloading'), 'TroubleshootingGuide must cover Android sideloading');
  assert.ok(troubleSrc.includes('Allow from this source'), 'TroubleshootingGuide must explain Allow from this source');
});

test('workspace - dedicated DownloadPage component and /download routing integrity', () => {
  // 1. Verify DownloadPage.jsx exists and exports component
  const downloadPagePath = path.join(rootDir, 'client', 'src', 'components', 'DownloadPage.jsx');
  assert.ok(fs.existsSync(downloadPagePath), 'client/src/components/DownloadPage.jsx must exist');
  const downloadPageSrc = fs.readFileSync(downloadPagePath, 'utf8');
  assert.ok(downloadPageSrc.includes('export default function DownloadPage'), 'DownloadPage must export default function DownloadPage');

  // 2. Verify all 4 download methods and guides are present
  assert.ok(downloadPageSrc.includes('SonicWave-Custom-Installer.exe'), 'DownloadPage must feature Windows Custom Installer');
  assert.ok(downloadPageSrc.includes('SonicWave.apk'), 'DownloadPage must feature Android APK');
  assert.ok(downloadPageSrc.includes('SonicWave-v1.0.0-Windows.zip'), 'DownloadPage must feature Windows Portable ZIP');
  assert.ok(downloadPageSrc.includes('SonicWave-v1.0.0-macOS.zip'), 'DownloadPage must feature macOS Package');
  assert.ok(downloadPageSrc.includes('How to Install &amp; Use:'), 'DownloadPage must include usage guides for each method');

  // 3. Verify App.jsx routes /download and /downloads to DownloadPage
  const appSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'App.jsx'), 'utf8');
  assert.ok(appSrc.includes("import DownloadPage from './components/DownloadPage'"), 'App.jsx must import DownloadPage');
  assert.ok(appSrc.includes("pathname === '/download'"), 'App.jsx must route /download');
  assert.ok(appSrc.includes("<DownloadPage onNavigate={navigateTo} />"), 'App.jsx must render DownloadPage');

  // 4. Verify LandingPage DOWNLOAD NOW button navigates to /download
  const landingSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'LandingPage.jsx'), 'utf8');
  assert.ok(landingSrc.includes("onNavigate('download', '/download')"), 'LandingPage handleDownloadClick must route to /download');

  // 5. Verify sitemap and llms.txt include /download
  const sitemapSrc = fs.readFileSync(path.join(rootDir, 'client', 'public', 'sitemap.xml'), 'utf8');
  assert.ok(sitemapSrc.includes('https://ytmp-3-five.vercel.app/download'), 'sitemap.xml must include /download');
  const llmsSrc = fs.readFileSync(path.join(rootDir, 'client', 'public', 'llms.txt'), 'utf8');
  assert.ok(llmsSrc.includes('https://ytmp-3-five.vercel.app/download'), 'llms.txt must include /download');
});

test('workspace - download methods 4-card single-row alignment integrity', () => {
  // 1. Verify Download methods grid in index.css has repeat(4, minmax(0, 1fr))
  const cssSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'index.css'), 'utf8');
  assert.ok(cssSrc.includes('grid-template-columns: repeat(4, minmax(0, 1fr));'), 'index.css must configure 4-column aligned grid with minmax(0, 1fr)');
  assert.ok(cssSrc.includes('@media (max-width: 960px)'), 'index.css must maintain 4 columns down to 960px');

  // 2. Verify DownloadPage.jsx uses download-methods-grid cleanly without Tip Jar
  const downloadSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'components', 'DownloadPage.jsx'), 'utf8');
  assert.ok(downloadSrc.includes('download-methods-grid'), 'DownloadPage must use download-methods-grid');
  assert.strictEqual(downloadSrc.includes('TipJarModal'), false, 'DownloadPage must not include TipJarModal');
});

test('workspace - web tools, engineering guides, changelog, and prerender setup integrity', () => {
  const requiredFiles = [
    path.join(rootDir, 'client', 'src', 'routeMeta.js'),
    path.join(rootDir, 'client', 'src', 'entry-server.jsx'),
    path.join(rootDir, 'client', 'src', 'utils', 'audioAnalyzer.js'),
    path.join(rootDir, 'client', 'src', 'utils', 'audioEditor.js'),
    path.join(rootDir, 'client', 'src', 'components', 'tools', 'AudioAnalyzer.jsx'),
    path.join(rootDir, 'client', 'src', 'components', 'tools', 'AudioEditor.jsx'),
    path.join(rootDir, 'client', 'src', 'components', 'guides', 'guidesData.js'),
    path.join(rootDir, 'client', 'src', 'components', 'guides', 'GuidesHub.jsx'),
    path.join(rootDir, 'client', 'src', 'components', 'guides', 'GuideArticle.jsx'),
    path.join(rootDir, 'client', 'src', 'components', 'guides', 'ChangelogPage.jsx'),
    path.join(rootDir, 'scripts', 'prerender.mjs')
  ];
  for (const f of requiredFiles) {
    assert.ok(fs.existsSync(f), `${path.relative(rootDir, f)} must exist`);
  }

  const sitemapSrc = fs.readFileSync(path.join(rootDir, 'client', 'public', 'sitemap.xml'), 'utf8');
  assert.ok(sitemapSrc.includes('/tools/audio-analyzer'), 'sitemap.xml must include /tools/audio-analyzer');
  assert.ok(sitemapSrc.includes('/guides'), 'sitemap.xml must include /guides');
  assert.ok(sitemapSrc.includes('/changelog'), 'sitemap.xml must include /changelog');

  const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
  assert.strictEqual(vercelConfig.cleanUrls, true, 'vercel.json must enable cleanUrls for pre-rendered routes');

  const appSrc = fs.readFileSync(path.join(rootDir, 'client', 'src', 'App.jsx'), 'utf8');
  assert.ok(appSrc.includes('/tools/audio-analyzer'), 'App.jsx must route /tools/audio-analyzer');
  assert.ok(appSrc.includes('/guides'), 'App.jsx must route /guides');
  assert.ok(appSrc.includes('/changelog'), 'App.jsx must route /changelog');

  // Verify pre-rendered dist outputs when client/dist exists
  const distAbout = path.join(rootDir, 'client', 'dist', 'about.html');
  const distAnalyzer = path.join(rootDir, 'client', 'dist', 'tools', 'audio-analyzer.html');
  const distEditor = path.join(rootDir, 'client', 'dist', 'tools', 'audio-editor.html');
  if (fs.existsSync(distAbout) && fs.existsSync(distAnalyzer) && fs.existsSync(distEditor)) {
    const aboutHtml = fs.readFileSync(distAbout, 'utf8');
    const analyzerHtml = fs.readFileSync(distAnalyzer, 'utf8');
    const editorHtml = fs.readFileSync(distEditor, 'utf8');
    assert.ok(aboutHtml.includes('About SonicWave'), 'dist/about.html must contain pre-rendered About content inside #root');
    assert.ok(aboutHtml.includes('<link rel="canonical" href="https://ytmp-3-five.vercel.app/about" />'), 'dist/about.html must have self-referencing canonical');
    assert.ok(analyzerHtml.includes('Audio Inspector'), 'dist/tools/audio-analyzer.html must contain pre-rendered Audio Inspector markup');
    assert.ok(analyzerHtml.includes('<link rel="canonical" href="https://ytmp-3-five.vercel.app/tools/audio-analyzer" />'), 'dist/tools/audio-analyzer.html must have self-referencing canonical');
    assert.ok(editorHtml.includes('Peak Normalizer'), 'dist/tools/audio-editor.html must contain pre-rendered Audio Editor markup');
    assert.ok(editorHtml.includes('<link rel="canonical" href="https://ytmp-3-five.vercel.app/tools/audio-editor" />'), 'dist/tools/audio-editor.html must have self-referencing canonical');
  }
});






