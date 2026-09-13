const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');
const ASSETS = path.join(ROOT, 'assets');
const TEMPLATES = path.join(ROOT, 'templates');
const CONTENT = path.join(ROOT, 'content');
const SITE_URL = 'https://fikua.com';

// Google Calendar appointment-scheduling page (booking happens on Google's side,
// so the site itself collects no personal data — privacy policy stays accurate).
const MEETING_URL = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0wCeTN_rFOggl-Rdkw4h64vJ97xFujzh4egCdqcTi7-BgprNka-bmXpzCEGVd543Z17N7SPHna';

const LANGS = ['en', 'es', 'ca'];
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
  const legalTemplate = readFile(path.join(TEMPLATES, 'legal.html'));

  const allPages = [];
  const today = new Date().toISOString().split('T')[0];

  // Preload content for every language so we can build cross-language
  // hreflang alternate links (each language uses localised route slugs).
  const contentByLang = {};
  for (const l of LANGS) contentByLang[l] = loadContent(l);

  // page ∈ "home" | "legal" | "privacy" — resolves the localised path per lang.
  function pathFor(lang, page) {
    const c = contentByLang[lang];
    if (page === 'home') return `/${lang}/`;
    if (page === 'legal') return `/${lang}/${c.routes.legal}/`;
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

    const otherLangs = LANGS.filter(l => l !== lang);
    const langSwitcher = otherLangs
      .map(l => `<a href="/${l}/" hreflang="${l}">${langName(l)}</a>`)
      .join('');

    const baseVars = {
      lang,
      site_url: SITE_URL,
      lang_current: lang.toUpperCase(),
      lang_switcher: langSwitcher,
      nav_home: c.nav.home,
      nav_what: c.nav.what,
      nav_areas: c.nav.areas,
      nav_contact: c.nav.contact,
      nav_legal: c.nav.legal,
      nav_privacy: c.nav.privacy,
      route_legal: c.routes.legal,
      route_privacy: c.routes.privacy,
      footer_tagline: c.footer.tagline,
      footer_location: c.footer.location,
      footer_legal: c.footer.legal,
      footer_privacy: c.footer.privacy,
      footer_lab: c.footer.lab,
      footer_copy: c.footer.copy,
      year: new Date().getFullYear().toString(),
      skip_to_content: skipLabel(lang),
      org_jsonld: orgJsonLd(c),
    };

    function renderPage(content, vars) {
      return render(baseTemplate, { ...baseVars, ...vars, content });
    }

    // --- Home ---
    const homeContent = render(homeTemplate, {
      hero_eyebrow: c.hero.eyebrow,
      hero_title: c.hero.title,
      hero_lead: c.hero.lead,
      hero_cta_primary: c.hero.cta_primary,
      hero_cta_secondary: c.hero.cta_secondary,
      what_title: c.what.title,
      what_p1: c.what.p1,
      what_p2: c.what.p2,
      principles_title: c.principles.title,
      principle_1_title: c.principles.items[0].title,
      principle_1_body: c.principles.items[0].body,
      principle_2_title: c.principles.items[1].title,
      principle_2_body: c.principles.items[1].body,
      principle_3_title: c.principles.items[2].title,
      principle_3_body: c.principles.items[2].body,
      areas_title: c.areas.title,
      lab_title: c.areas.lab.title,
      lab_badge: c.areas.lab.badge,
      lab_p1: c.areas.lab.p1,
      lab_p2: c.areas.lab.p2,
      lab_recognition: c.areas.lab.recognition,
      lab_link: c.areas.lab.link,
      starflux_title: c.areas.starflux.title,
      starflux_badge: c.areas.starflux.badge,
      starflux_p1: c.areas.starflux.p1,
      starflux_p2: c.areas.starflux.p2,
      starflux_link: c.areas.starflux.link,
      soon_title: c.areas.soon.title,
      soon_body: c.areas.soon.body,
      follow_label: c.areas.follow_label,
      contact_title: c.contact.title,
      contact_body: c.contact.body,
      contact_email_label: c.contact.email_label,
      contact_meeting_label: c.contact.meeting_label,
      contact_meeting_url: MEETING_URL,
    });

    const homeHtml = renderPage(homeContent, {
      page_title: c.meta.title,
      page_description: c.meta.description,
      page_url: `${SITE_URL}/${lang}/`,
      hreflang_links: hreflangFor('home'),
      active_home: 'active',
      active_legal: '',
      active_privacy: '',
    });
    fs.writeFileSync(path.join(langDir, 'index.html'), homeHtml);
    allPages.push({ url: `/${lang}/`, lang });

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
      active_home: '',
      active_legal: 'active',
      active_privacy: '',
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
      active_home: '',
      active_legal: '',
      active_privacy: 'active',
    });
    fs.writeFileSync(path.join(privacyDir, 'index.html'), privacyHtml);
    allPages.push({ url: `/${lang}/${c.routes.privacy}/`, lang });
  }

  // --- Root index.html: language detection redirect ---
  const rootIndex = readFile(path.join(SRC, 'index.html'));
  fs.writeFileSync(path.join(DIST, 'index.html'), rootIndex);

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

  console.log(`Built ${allPages.length + 2} pages to dist/`);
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
    name: 'fikua',
    url: SITE_URL,
    description: c.meta.description,
    foundingLocation: 'Barcelona, Spain',
    email: 'hola@fikua.com',
    sameAs: [
      'https://github.com/fikua',
      'https://www.linkedin.com/company/fikua',
      'https://lab.fikua.com',
      'https://starflux.fikua.com',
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
