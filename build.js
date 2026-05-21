const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, 'dist');
const SRC = path.join(__dirname, 'src');
const ASSETS = path.join(__dirname, 'assets');
const SITE_URL = 'https://fikua.com';

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

function build() {
  console.log('Building fikua.com...');

  if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true });
  ensureDir(DIST);

  copyDir(ASSETS, path.join(DIST, 'assets'));

  for (const file of fs.readdirSync(SRC)) {
    if (!file.endsWith('.html')) continue;
    fs.copyFileSync(path.join(SRC, file), path.join(DIST, file));
  }

  const today = new Date().toISOString().split('T')[0];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots);

  console.log('Built to dist/');
}

if (process.argv.includes('--watch')) {
  build();
  console.log('Watching for changes...');
  for (const dir of [SRC, ASSETS]) {
    if (!fs.existsSync(dir)) continue;
    fs.watch(dir, { recursive: true }, () => {
      console.log('Change detected, rebuilding...');
      try { build(); } catch (e) { console.error('Build error:', e.message); }
    });
  }
} else {
  build();
}
