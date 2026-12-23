const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');
const ASSETS = path.join(ROOT, 'assets');
const TEMPLATES = path.join(ROOT, 'templates');
const CONTENT = path.join(ROOT, 'content');
const SITE_URL = 'https://fikua.com';
const LEGAL = path.join(ROOT, 'legal');
const { APPS, TITLES, TRANSLATED, LABELS } = require('./legal/apps.js');

// Google Calendar appointment-scheduling page (booking happens on Google's side,
// so the site itself collects no personal data — privacy policy stays accurate).
const MEETING_URL = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0wCeTN_rFOggl-Rdkw4h64vJ97xFujzh4egCdqcTi7-BgprNka-bmXpzCEGVd543Z17N7SPHna';

// Cloudflare Web Analytics site token (cookieless). Public by design: it ends
// up in the HTML. Empty = no beacon. Created in the Cloudflare dashboard
// (Analytics & Logs > Web Analytics, host fikua.com, manual JS snippet).
const ANALYTICS_TOKEN = '91dd8ac0653f45e7ad103fe6f3541fe3';

// Contact clicks cannot be counted as events in Web Analytics, so each contact
// link goes through a small page that loads the beacon and then redirects.
// A page view of /trucada/ or /correu/ is one click.
const CONTACT_REDIRECTS = [
  // No page links to /trucada/ any more; it stays for links already sent.
  { dir: 'trucada', target: MEETING_URL },
  { dir: 'correu', target: 'mailto:hola@fikua.com' },
];

function analyticsTag() {
  if (!ANALYTICS_TOKEN) return '';
  return `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${ANALYTICS_TOKEN}"}'></script>`;
}

function redirectPage(target) {
  return `<!DOCTYPE html>
<html lang="ca">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Fikua</title>
  <noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
  ${analyticsTag()}
</head>
<body>
  <p><a href="${target}">Continua · Continúa · Continue</a></p>
  <script>setTimeout(function () { window.location.replace(${JSON.stringify(target)}); }, 400);</script>
</body>
</html>
`;
}

const LANGS = ['ca', 'es', 'en'];
const DEFAULT_LANG = 'en';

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

function render(template, vars) {
  let out = template;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{{${key}}}`, value ?? '');
  }
  return out;
}

function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}_${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, out);
    else out[key] = String(v);
  }
  return out;
}

// A project comes from content/<lang>.json, projects.items. Its picture is
// assets/img/projects/<id>.webp, 1280x800.
function projectImg(p, lazy) {
  return `<img src="/assets/img/projects/${p.id}.webp" width="1280" height="800" alt="${p.alt}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
}

function projectCard(p, projectsPath) {
  return `          <li class="pcard">
            ${projectImg(p, true)}
            <div class="b"><span class="status">${p.status}</span><h3><a href="${projectsPath}#${p.id}">${p.name}</a></h3><p>${p.summary}</p></div>
          </li>`;
}

// Videos: assets/video/<project id>/<video id>.mp4, its poster <video id>.webp
// and one caption file per language, <video id>.<lang>.vtt. No sound.
function projectVideos(p, lang) {
  if (!p.videos) return '';
  const dir = `/assets/video/${p.id}`;
  return `
        <div class="videos">
          <h3>${p.videos_title}</h3>
          <ul>${p.videos.map(v => `
            <li><figure>
              <video controls muted playsinline preload="none" width="1280" height="800" poster="${dir}/${v.id}.webp">
                <source src="${dir}/${v.id}.mp4" type="video/mp4">
                <track kind="captions" src="${dir}/${v.id}.${lang}.vtt" srclang="${lang}" label="${langName(lang)}" default>
              </video>
              <figcaption>${v.title}</figcaption>
            </figure></li>`).join('')}
          </ul>
        </div>`;
}

function projectDetail(p, t, lang) {
  return `
    <section id="${p.id}" class="sec project" aria-labelledby="t-${p.id}">
      <div class="in">
        <figure>${projectImg(p, false)}</figure>
        <div>
          <span class="status">${p.status}</span>
          <h2 id="t-${p.id}">${p.name}</h2>
          <p class="lead">${p.summary}</p>${p.note ? `
          <p class="note">${p.note}</p>` : ''}
          <h3>${t.problem}</h3><p>${p.problem}</p>
          <h3>${t.built}</h3><ul>${p.built.map(b => `<li>${b}</li>`).join('')}</ul>
          <h3>${t.state}</h3><p>${p.state}</p>
          <p class="plinks">${p.links.map(([label, url]) => `<a class="textlink" href="${url}" rel="noopener">${label}</a>`).join('')}</p>
        </div>${projectVideos(p, lang)}
      </div>
    </section>`;
}

function readFile(p) {
  return fs.readFileSync(p, 'utf-8');
}

function loadContent(lang) {
  const file = path.join(CONTENT, `${lang}.json`);
  return JSON.parse(readFile(file));
}

function build() {
  console.log('Building fikua.com...');

  if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true });
  ensureDir(DIST);

  copyDir(ASSETS, path.join(DIST, 'assets'));

  const baseTemplate = readFile(path.join(TEMPLATES, 'base.html'));
  const homeTemplate = readFile(path.join(TEMPLATES, 'home.html'));
  const projectsTemplate = readFile(path.join(TEMPLATES, 'projects.html'));
  const buildTemplate = readFile(path.join(TEMPLATES, 'how-i-build.html'));
  const legalTemplate = readFile(path.join(TEMPLATES, 'legal.html'));

  const allPages = [];
  const today = new Date().toISOString().split('T')[0];

  // Preload content for every language so we can build cross-language
  // hreflang alternate links (each language uses localised route slugs).
  const contentByLang = {};
  for (const l of LANGS) contentByLang[l] = loadContent(l);

  // page ∈ "home" | "projects" | "build" | "legal" | "privacy" — resolves the localised path per lang.
  function pathFor(lang, page) {
    const c = contentByLang[lang];
    if (page === 'home') return `/${lang}/`;
    if (page === 'legal') return `/${lang}/${c.routes.legal}/`;
    if (page === 'projects') return `/${lang}/${c.routes.projects}/`;
    if (page === 'build') return `/${lang}/${c.routes.build}/`;
    if (page.startsWith('legal/')) return `/${lang}/${page}/`;
    if (page === 'privacy') return `/${lang}/${c.routes.privacy}/`;
    return `/${lang}/`;
  }

  function hreflangFor(page) {
    const lines = LANGS.map(
      l => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${pathFor(l, page)}">`
    );
    lines.push(`<link rel="alternate" hreflang="x-default" href="${SITE_URL}${pathFor(DEFAULT_LANG, page)}">`);
    return lines.join('\n  ');
  }

  for (const lang of LANGS) {
    const c = contentByLang[lang];
    const langDir = path.join(DIST, lang);
    ensureDir(langDir);

    // The languages of the footer go to the same page in the other language.
    const langSwitcher = page => LANGS
      .map(l => `<a href="${pathFor(l, page)}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${langName(l)}</a>`)
      .join('');

    // Every content key is available to the templates as {{section_key}}
    // (nested keys joined with "_"), plus the computed values below.
    const baseVars = {
      ...flatten(c),
      lang,
      site_url: SITE_URL,
      analytics: analyticsTag(),
      year: new Date().getFullYear().toString(),
      skip_to_content: skipLabel(lang),
      org_jsonld: orgJsonLd(c),
      project_cards: c.projects.items.map(p => projectCard(p, pathFor(lang, 'projects'))).join('\n'),
      project_details: c.projects.items.map(p => projectDetail(p, c.projects, lang)).join('\n'),
    };

    function renderPage(content, vars) {
      return render(baseTemplate, { ...baseVars, ...vars, content });
    }

    // --- Home ---
    const homeContent = render(homeTemplate, baseVars);

    const homeHtml = renderPage(homeContent, {
      page_title: c.meta.title,
      page_description: c.meta.description,
      page_url: `${SITE_URL}/${lang}/`,
      hreflang_links: hreflangFor('home'),
      lang_switcher: langSwitcher('home'),
    });
    fs.writeFileSync(path.join(langDir, 'index.html'), homeHtml);
    allPages.push({ url: `/${lang}/`, lang });

    // --- Projects ---
    const projectsDir = path.join(langDir, c.routes.projects);
    ensureDir(projectsDir);
    fs.writeFileSync(path.join(projectsDir, 'index.html'), renderPage(render(projectsTemplate, baseVars), {
      page_title: `${c.projects.page_title} | Fikua`,
      page_description: c.projects.page_lead,
      page_url: `${SITE_URL}${pathFor(lang, 'projects')}`,
      hreflang_links: hreflangFor('projects'),
      lang_switcher: langSwitcher('projects'),
    }));
    allPages.push({ url: pathFor(lang, 'projects'), lang });

    // --- How I build ---
    const b = c.build;
    const steps = list => list.map(([name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`).join('');
    const buildDir = path.join(langDir, c.routes.build);
    ensureDir(buildDir);
    fs.writeFileSync(path.join(buildDir, 'index.html'), renderPage(render(buildTemplate, {
      ...baseVars,
      cycle: steps(b.cycle),
      gates: b.ci.map(g => `<li>${g}</li>`).join(''),
      stack_header: b.stack_head.map(h => `<th scope="col">${h}</th>`).join(''),
      stack_rows: b.stack.map(([area, ...cells]) => `<tr><th scope="row">${area}</th>${cells.map(x => `<td>${x}</td>`).join('')}</tr>`).join(''),
      company: steps(b.company),
    }), {
      page_title: `${b.title} | Fikua`,
      page_description: b.lead,
      page_url: `${SITE_URL}${pathFor(lang, 'build')}`,
      hreflang_links: hreflangFor('build'),
      lang_switcher: langSwitcher('build'),
    }));
    allPages.push({ url: pathFor(lang, 'build'), lang });

    // --- Aviso Legal ---
    const legalContent = render(legalTemplate, {
      page_heading: c.legal.title,
      page_body: c.legal.body,
    });
    const legalDir = path.join(langDir, c.routes.legal);
    ensureDir(legalDir);
    const legalHtml = renderPage(legalContent, {
      page_title: `${c.legal.title} | fikua`,
      page_description: c.legal.title,
      page_url: `${SITE_URL}/${lang}/${c.routes.legal}/`,
      hreflang_links: hreflangFor('legal'),
      lang_switcher: langSwitcher('legal'),
    });
    fs.writeFileSync(path.join(legalDir, 'index.html'), legalHtml);
    allPages.push({ url: `/${lang}/${c.routes.legal}/`, lang });

    // --- Privacidad ---
    const privacyContent = render(legalTemplate, {
      page_heading: c.privacy.title,
      page_body: c.privacy.body,
    });
    const privacyDir = path.join(langDir, c.routes.privacy);
    ensureDir(privacyDir);
    const privacyHtml = renderPage(privacyContent, {
      page_title: `${c.privacy.title} | fikua`,
      page_description: c.privacy.title,
      page_url: `${SITE_URL}/${lang}/${c.routes.privacy}/`,
      hreflang_links: hreflangFor('privacy'),
      lang_switcher: langSwitcher('privacy'),
    });
    fs.writeFileSync(path.join(privacyDir, 'index.html'), privacyHtml);
    allPages.push({ url: `/${lang}/${c.routes.privacy}/`, lang });
    // --- Legal texts of the applications: /<lang>/legal/<app>/<doc>/ ---
    for (const [app, a] of Object.entries(APPS)) {
      const L = LABELS[lang];
      const nav = doc => [...a.docs.map(d => `<a href="/${lang}/legal/${app}/${d}/"${d === doc ? ' aria-current="page"' : ''}>${TITLES[d][lang]}</a>`),
        `<a href="${a.licenses(lang)}">${L.licenses}</a>`].join('');
      const meta = a.version ? `${L.version} ${a.version}` : `${L.updated}: ${a.updated}`;
      const pages = [['', a.docs[0]], ...a.docs.map(d => [`${d}/`, d])];
      for (const [sub, doc] of pages) {
        const route = `legal/${app}/${sub}`.replace(/\/$/, '');
        const body = readFile(path.join(LEGAL, app, `${doc}.${lang}.html`));
        const content = render(legalTemplate, {
          page_heading: `${TITLES[doc][lang]} · ${a.name}`,
          page_body: `<p><a href="${a.home}">← ${L.back} ${a.name}</a></p>
      <nav class="legal-nav" aria-label="${L.texts} · ${a.name}">${nav(doc)}</nav>
      <p class="meta">${meta}</p>
      ${TRANSLATED[lang] ? `<p class="note">${TRANSLATED[lang]}</p>` : ''}
${body}`,
        });
        const dir = path.join(langDir, route);
        ensureDir(dir);
        fs.writeFileSync(path.join(dir, 'index.html'), renderPage(content, {
          page_title: `${TITLES[doc][lang]} · ${a.name} | Fikua`,
          page_description: `${a.name}: ${TITLES[doc][lang]}`,
          page_url: `${SITE_URL}/${lang}/${route}/`,
          hreflang_links: hreflangFor(route),
          lang_switcher: langSwitcher(route),
        }));
        allPages.push({ url: `/${lang}/${route}/`, lang });
      }
    }
  }

  // --- Root index.html: language detection redirect ---
  const rootIndex = readFile(path.join(SRC, 'index.html'));
  fs.writeFileSync(path.join(DIST, 'index.html'), rootIndex);

  // --- Contact redirect pages (count clicks) ---
  for (const r of CONTACT_REDIRECTS) {
    const dir = path.join(DIST, r.dir);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), redirectPage(r.target));
  }

  // --- 404 page ---
  const notFound = readFile(path.join(SRC, '404.html'));
  fs.writeFileSync(path.join(DIST, '404.html'), notFound);

  // --- sitemap.xml ---
  const sitemapEntries = allPages
    .map(p => `  <url>\n    <loc>${SITE_URL}${p.url}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

  // --- robots.txt ---
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots);

  // --- _headers (security headers; Workers static assets read it, do not serve it) ---
  fs.writeFileSync(path.join(DIST, '_headers'), securityHeaders());

  console.log(`Built ${allPages.length + 2} pages to dist/`);
}

// Content-Security-Policy for every page. Inline scripts are allowed one by
// one by their SHA-256 hash, computed from the built pages, so a new inline
// script is blocked until the next build. No inline styles (style="" or
// <style>): use classes in main.css. Cloudflare Web Analytics loads its beacon
// from static.cloudflareinsights.com and reports to cloudflareinsights.com.
function inlineScriptHashes(dir) {
  const hashes = new Set();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      inlineScriptHashes(full).forEach(h => hashes.add(h));
    } else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(full, 'utf8');
      for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
        const attrs = m[1] || '';
        if (/\ssrc=/.test(attrs) || /application\/ld\+json/.test(attrs)) continue;
        hashes.add(`'sha256-${crypto.createHash('sha256').update(m[2]).digest('base64')}'`);
      }
    }
  }
  return hashes;
}

function securityHeaders() {
  const scripts = [...inlineScriptHashes(DIST)].sort().join(' ');
  const csp = [
    "default-src 'self'",
    `script-src 'self' https://static.cloudflareinsights.com ${scripts}`.trim(),
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
  return ['/*', `  Content-Security-Policy: ${csp}`, '  X-Frame-Options: DENY', ''].join('\n');
}

function langName(code) {
  return { en: 'English', es: 'Español', ca: 'Català' }[code] || code;
}

function skipLabel(code) {
  return {
    en: 'Skip to main content',
    es: 'Saltar al contenido principal',
    ca: 'Vés al contingut principal',
  }[code] || 'Skip to main content';
}

// Minimal Organization schema — only facts already on the page. No invented data.
function orgJsonLd(c) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Fikua',
    url: SITE_URL,
    description: c.meta.description,
    foundingLocation: 'Barcelona, Spain',
    email: 'hola@fikua.com',
    sameAs: [
      'https://github.com/fikua',
      'https://www.linkedin.com/company/fikua',
    ],
  };
  return JSON.stringify(data);
}

if (process.argv.includes('--watch')) {
  build();
  console.log('Watching for changes...');
  for (const dir of [SRC, ASSETS, TEMPLATES, CONTENT]) {
    if (!fs.existsSync(dir)) continue;
    fs.watch(dir, { recursive: true }, () => {
      console.log('Change detected, rebuilding...');
      try { build(); } catch (e) { console.error('Build error:', e.message); }
    });
  }
} else {
  build();
}
