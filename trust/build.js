// Builds trust.fikua.com into dist/. The brand (CSS, font, logo, header script),
// the picture and the videos are those of fikua.com, copied from ../assets.
// The texts of the project (note, videos, alt) are those of its projects page,
// ../content/<lang>.json, so both sites say the same; the rest is in content.js.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SITE = path.join(ROOT, '..');
const DIST = path.join(ROOT, 'dist');
const SITE_URL = 'https://trust.fikua.com';
const LANGS = { ca: 'Català', es: 'Español', en: 'English' };
const TEXTS = require('./content.js');

const SHARED = [
  'css/main.css', 'js/main.js', 'fonts', 'video/fikua-trust',
  'img/favicon.svg', 'img/apple-touch-icon.png', 'img/projects/fikua-trust.webp',
];

// No inline script or style: the policy needs no hashes.
const HEADERS = `/*
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
`;

const LOGO = '<svg width="24" height="24" viewBox="0 0 500 500" aria-hidden="true"><g stroke-width="46" stroke-linecap="round"><line x1="250" y1="210" x2="250" y2="40" stroke="#E1241A"/><line x1="285" y1="230" x2="432" y2="145" stroke="#F6C915"/><line x1="285" y1="270" x2="432" y2="355" stroke="#0E1116"/><line x1="250" y1="290" x2="250" y2="460" stroke="#1A4C9C"/><line x1="215" y1="270" x2="68" y2="355" stroke="#F6C915"/><line x1="215" y1="230" x2="68" y2="145" stroke="#0E1116"/></g></svg>';

const list = items => items.map(i => `<li>${i}</li>`).join('');

function page(lang) {
  const t = TEXTS[lang];
  const site = JSON.parse(fs.readFileSync(path.join(SITE, 'content', `${lang}.json`), 'utf8'));
  const p = site.projects.items.find(i => i.id === 'fikua-trust');
  const home = `https://fikua.com/${lang}/`;
  const nav = `<a href="#que">${t.nav.what}</a><a href="#com">${t.nav.how}</a><a href="#videos">${t.nav.videos}</a><a href="#public">${t.nav.open}</a>`;
  const video = v => `
          <li><figure>
            <video controls muted playsinline preload="none" width="1280" height="800" poster="/assets/video/fikua-trust/${v.id}.webp">
              <source src="/assets/video/fikua-trust/${v.id}.mp4" type="video/mp4">
              <track kind="captions" src="/assets/video/fikua-trust/${v.id}.${lang}.vtt" srclang="${lang}" label="${LANGS[lang]}" default>
            </video>
            <figcaption>${v.title}</figcaption>
          </figure></li>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.title}</title>
  <meta name="description" content="${p.summary}">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="canonical" href="${SITE_URL}/${lang}/">
  ${Object.keys(LANGS).map(l => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}/">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${SITE_URL}/">
  <meta property="og:title" content="${t.title}">
  <meta property="og:description" content="${p.summary}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${SITE_URL}/${lang}/">
  <meta property="og:image" content="https://fikua.com/assets/img/og-default.png">
  <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/main.css">
  <link rel="stylesheet" href="/assets/css/trust.css">
  <script src="/assets/js/main.js" defer></script>
</head>
<body>
  <a href="#main-content" class="skip-link">${t.skip}</a>
  <header class="nav" id="nav">
    <div class="in">
      <a class="logo" href="/${lang}/">${LOGO} Fikua Trust</a>
      <nav class="links" aria-label="${site.nav.label}">${nav}</nav>
      <div class="lang-switcher">
        <button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false"><span class="sr">${site.nav.lang_label}: </span>${lang.toUpperCase()}
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 4l3 3 3-3"/></svg>
        </button>
        <div class="lang-dropdown">${Object.keys(LANGS).filter(l => l !== lang).map(l => `<a href="/${l}/" hreflang="${l}" lang="${l}">${LANGS[l]}</a>`).join('')}</div>
      </div>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-panel" aria-label="${site.nav.menu}">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 5h13M2.5 9h13M2.5 13h13"/></svg>
      </button>
    </div>
    <nav class="menu-panel" id="menu-panel" aria-label="${site.nav.label}">${nav}</nav>
  </header>

  <main id="main-content">
    <section class="hero sm" aria-labelledby="t-hero">
      <div class="in">
        <span class="status">${p.status}</span>
        <h1 id="t-hero">${t.hero}</h1>
        <p class="sub">${p.problem}</p>
        <p class="note">${p.note}</p>
        <figure class="shot"><img src="/assets/img/projects/fikua-trust.webp" width="1280" height="800" alt="${p.alt}"></figure>
      </div>
    </section>

    <section class="sec" id="que" aria-labelledby="t-que">
      <div class="in">
        <div class="intro"><h2 id="t-que">${t.what.title}</h2><p class="lead">${t.what.lead}</p></div>
        <div class="two">${t.what.services.map(s => `
          <div><h3>${s.name}</h3><p>${s.text}</p><ul>${list(s.points)}</ul></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec" id="com" aria-labelledby="t-com">
      <div class="in">
        <div class="intro"><h2 id="t-com">${t.how.title}</h2><p class="lead">${t.how.lead}</p></div>
        <ol class="chain">${t.how.chain.map(([name, text]) => `
          <li><h3>${name}</h3><p>${text}</p></li>`).join('')}
        </ol>
        <p class="after">${t.how.after}</p>
      </div>
    </section>

    <section class="sec" id="videos" aria-labelledby="t-videos">
      <div class="in">
        <div class="intro"><h2 id="t-videos">${p.videos_title}</h2><p class="lead">${t.videos}</p></div>
        <div class="videos"><ul>${p.videos.map(video).join('')}
        </ul></div>
      </div>
    </section>

    <section class="sec" id="public" aria-labelledby="t-public">
      <div class="in">
        <div class="intro"><h2 id="t-public">${t.open.title}</h2><p class="lead">${t.open.lead}</p></div>
        <ul class="linklist">${t.open.links.map(([label, url, text]) => `
          <li><a class="textlink" href="${url}" rel="noopener">${label}</a><span>${text}</span></li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="sec end" aria-labelledby="t-end">
      <div class="in">
        <div><h2 id="t-end">${t.end.title}</h2><p class="lead">${t.end.lead}</p></div>
        <div class="acts"><a class="btn btn-p" href="mailto:hola@fikua.com">${site.hero.mail}</a></div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="in">
      <div class="cols">
        <div><a class="logo" href="${home}">fikua</a><p class="blurb">${site.footer.blurb}</p></div>
        <div><h2>Fikua</h2><ul><li><a href="${home}${site.routes.projects}/">${site.nav.projects}</a></li></ul></div>
        <div><h2>${site.footer.contact}</h2><ul><li><a href="mailto:hola@fikua.com">hola@fikua.com</a></li></ul></div>
        <div><h2>${site.footer.legal_title}</h2><ul>
          <li><a href="${home}${site.routes.legal}/">${site.nav.legal}</a></li>
          <li><a href="${home}${site.routes.privacy}/">${site.nav.privacy}</a></li>
        </ul></div>
      </div>
      <div class="base"><span>&copy; ${new Date().getFullYear()} Oriol Canadés Díez, Barcelona</span></div>
    </div>
  </footer>
</body>
</html>
`;
}

fs.rmSync(DIST, { recursive: true, force: true });
for (const f of SHARED) fs.cpSync(path.join(SITE, 'assets', f), path.join(DIST, 'assets', f), { recursive: true });
for (const [from, to] of [['trust.css', 'assets/css/trust.css'], ['root.js', 'assets/js/root.js'], ['root.html', 'index.html'], ['404.html', '404.html']]) {
  fs.copyFileSync(path.join(ROOT, 'src', from), path.join(DIST, to));
}
for (const lang of Object.keys(LANGS)) {
  fs.mkdirSync(path.join(DIST, lang), { recursive: true });
  fs.writeFileSync(path.join(DIST, lang, 'index.html'), page(lang));
}
fs.writeFileSync(path.join(DIST, '_headers'), HEADERS);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(LANGS).map(l => `  <url><loc>${SITE_URL}/${l}/</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Built trust.fikua.com to trust/dist/');
