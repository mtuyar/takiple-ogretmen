// Takiple derleme betiği
//   node build.mjs  →  dist/        (web/PWA sürümü: sunucuya yüklenecek klasör)
//                      dist/takiple-tek-dosya.html (tek dosya, internetsiz, eskisi gibi açılır)
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const r = (...p) => path.join(root, ...p);
const read = p => fs.readFileSync(r(p), 'utf8');
const nm = p => r('node_modules', p);

const pkg = JSON.parse(read('package.json'));
const dist = r('dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets', 'fonts'), { recursive: true });
fs.mkdirSync(path.join(dist, 'icons'), { recursive: true });
fs.mkdirSync(r('build'), { recursive: true });

// ---------- CSS (Tailwind) ----------
execFileSync(nm('.bin/tailwindcss'), ['-c', 'tailwind.config.cjs', '-i', 'src/styles.css', '-o', 'build/tw.css', '--minify'], { cwd: root, stdio: 'inherit' });
const twCss = read('build/tw.css');

// ---------- Yazı tipleri ----------
const fontFiles = [];
const fontFaces = [];
const latinRange = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const latinExtRange = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
for (const weight of [400, 500, 600, 700, 800]) {
  for (const [subset, range] of [['latin-ext', latinExtRange], ['latin', latinRange]]) {
    const file = `plus-jakarta-sans-${subset}-${weight}-normal.woff2`;
    fontFiles.push({ src: nm(`@fontsource/plus-jakarta-sans/files/${file}`), name: file });
    fontFaces.push({ file, css: `@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-display:swap;font-weight:${weight};src:url(fonts/${file}) format('woff2');unicode-range:${range}}` });
  }
}
fontFiles.push({ src: nm('@fortawesome/fontawesome-free/webfonts/fa-solid-900.woff2'), name: 'fa-solid-900.woff2' });

// Font Awesome: yalnızca kullanılan ikonlar
const faCore = fs.readFileSync(nm('@fortawesome/fontawesome-free/css/fontawesome.min.css'), 'utf8');
const faSolid = fs.readFileSync(nm('@fortawesome/fontawesome-free/css/solid.min.css'), 'utf8')
  .replace(/url\(\.\.\/webfonts\/fa-solid-900\.woff2\)/g, 'url(fonts/fa-solid-900.woff2)')
  .replace(/,url\(\.\.\/webfonts\/fa-solid-900\.ttf\) format\("truetype"\)/g, '');
const sources = read('src/body.part.html') + read('src/app.js');
const usedIcons = new Set(sources.match(/fa-[a-z0-9-]+/g));
const faRules = faCore.replace(/\/\*[\s\S]*?\*\//g, '');
// .fa-xxx{--fa:"\f123"} kurallarından yalnız kullanılanları tut
const iconRuleRe = /((?:\.fa-[a-z0-9-]+(?::before)?,?)+)\{--fa:"[^"]+"(?:;--fa--fa:"[^"]+")?\}/g;
const faCoreSlim = faRules.replace(iconRuleRe, (rule, selectors) => {
  const names = selectors.split(',').map(s => s.replace(/:before$/, '').slice(1));
  return names.some(n => usedIcons.has(n)) ? rule : '';
});

// ---------- JS ----------
const version = `${pkg.version}`;
const appJs = read('src/app.js').replace('__APP_VERSION__', version);
const vendor = [
  { name: 'xlsx.full.min.js', code: fs.readFileSync(nm('xlsx/dist/xlsx.full.min.js'), 'utf8') },
  { name: 'qrcode.min.js', code: read('src/vendor/qrcode.min.js') },
  { name: 'html5-qrcode.min.js', code: fs.readFileSync(nm('html5-qrcode/html5-qrcode.min.js'), 'utf8') },
  { name: 'jspdf.umd.min.js', code: fs.readFileSync(nm('jspdf/dist/jspdf.umd.min.js'), 'utf8').replace(/\n\/\/# sourceMappingURL=.*$/m, '') }
];

const head = read('src/head.part.html');
const body = read('src/body.part.html');
const appCss = fontFaces.map(f => f.css).join('\n') + '\n' + faCoreSlim + '\n' + faSolid + '\n' + twCss;

// ---------- 1) Web / PWA sürümü ----------
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
const cssName = `app.${hash(appCss)}.css`;
const jsName = `app.${hash(appJs)}.js`;
fs.writeFileSync(path.join(dist, 'assets', cssName), appCss);
fs.writeFileSync(path.join(dist, 'assets', jsName), appJs);
for (const v of vendor) fs.writeFileSync(path.join(dist, 'assets', v.name), v.code);
for (const f of fontFiles) fs.copyFileSync(f.src, path.join(dist, 'assets', 'fonts', f.name));
for (const f of fs.readdirSync(r('src/icons'))) fs.copyFileSync(r('src/icons', f), path.join(dist, 'icons', f));

const webHead = `
    <link rel="manifest" href="manifest.webmanifest">
    <link rel="icon" type="image/svg+xml" href="icons/icon.svg">
    <link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
    <link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
    <link rel="preload" href="assets/fonts/plus-jakarta-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="assets/${cssName}">`;
const webScripts = vendor.map(v => `    <script defer src="assets/${v.name}"></script>`).join('\n') + `\n    <script defer src="assets/${jsName}"></script>`;
const webHtml = head.replace('<!--BUILD:HEAD-->', webHead.trim()) + '\n' + body + '\n' + webScripts + '\n</body>\n</html>\n';
fs.writeFileSync(path.join(dist, 'index.html'), webHtml);

const manifest = {
  name: 'Takiple • Öğretmen Portalı',
  short_name: 'Takiple',
  description: 'Sınıf değerlendirme, konuşma sınavı, ders katılımı ve kitap okuma takibi.',
  lang: 'tr',
  dir: 'ltr',
  id: './',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'any',
  background_color: '#F3F6F8',
  theme_color: '#ffffff',
  categories: ['education', 'productivity'],
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
  ]
};
fs.writeFileSync(path.join(dist, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));

// Servis çalışanı: tüm dosyaları önbelleğe alır → internetsiz açılır; yeni sürüm gelince "Güncelle" bandı çıkar
const precache = [];
const walk = dir => {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full);
    else if (!ent.name.endsWith('.html') || ent.name === 'index.html') precache.push(path.relative(dist, full).split(path.sep).join('/'));
  }
};
walk(dist);
precache.push('./');
const buildId = hash(precache.map(p => p === './' ? '' : fs.readFileSync(path.join(dist, p))).join('|'));
const sw = `// Takiple servis çalışanı — sürüm ${version} (${buildId})
const CACHE = 'takiple-${buildId}';
const PRECACHE = ${JSON.stringify(precache.sort())};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('takiple-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(caches.match('index.html', { ignoreSearch: true }).then((cached) => cached || fetch(req)));
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((cached) => cached || fetch(req)));
});
`;
fs.writeFileSync(path.join(dist, 'sw.js'), sw);

// ---------- 2) Tek dosya sürümü (internetsiz, dosya olarak açılır) ----------
const b64 = p => fs.readFileSync(p).toString('base64');
let inlineCss = appCss;
for (const f of fontFiles) {
  inlineCss = inlineCss.split(`url(fonts/${f.name})`).join(`url(data:font/woff2;base64,${b64(f.src)})`);
}
const iconPng = fs.existsSync(r('src/icons/icon-192.png')) ? `<link rel="icon" type="image/png" href="data:image/png;base64,${b64(r('src/icons/icon-192.png'))}">` : '';
const safeInline = code => code.replace(/<\/script/gi, '<\\/script');
const singleHead = `${iconPng}\n    <style>${inlineCss}</style>`;
const singleScripts = vendor.map(v => `<script>${safeInline(v.code)}</script>`).join('\n') + `\n<script>${safeInline(appJs)}</script>`;
const singleHtml = head.replace('<!--BUILD:HEAD-->', singleHead) + '\n' + body + '\n' + singleScripts + '\n</body>\n</html>\n';
fs.writeFileSync(path.join(dist, 'takiple-tek-dosya.html'), singleHtml);

// ---------- 3) Android uygulaması için web klasörü (Capacitor) ----------
const appDir = r('dist-app');
fs.rmSync(appDir, { recursive: true, force: true });
fs.cpSync(dist, appDir, { recursive: true, filter: src => !src.endsWith('takiple-tek-dosya.html') && !src.endsWith('sw.js') && !src.endsWith('manifest.webmanifest') });

// Uygulama içi güncelleme kontrolü bu dosyayı okur
const apkInfo = {
  version,
  apk: 'https://github.com/mtuyar/takiple-ogretmen/releases/latest/download/Takiple.apk',
  notes: pkg.takipleNotes || ''
};
fs.writeFileSync(path.join(dist, 'version.json'), JSON.stringify(apkInfo, null, 2));

const kb = p => (fs.statSync(path.join(dist, p)).size / 1024).toFixed(0) + ' KB';
console.log(`\nTakiple ${version} derlendi (build ${buildId})`);
console.log(`  dist/index.html            ${kb('index.html')}`);
console.log(`  dist/assets/${cssName}  ${kb('assets/' + cssName)}`);
console.log(`  dist/assets/${jsName}   ${kb('assets/' + jsName)}`);
console.log(`  dist/takiple-tek-dosya.html ${kb('takiple-tek-dosya.html')}`);
console.log(`  ${precache.length} dosya önbelleğe alınacak`);
