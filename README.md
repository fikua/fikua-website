# fikua-website

Corporate website for [fikua.com](https://fikua.com). Static single-page site, deployed to Cloudflare Pages.

## Stack

- HTML/CSS/JS vanilla — no frameworks
- Node build script (`build.js`) — emits `dist/`
- Hosted on Cloudflare Pages
- Email via Cloudflare Email Routing (`hola@`, `hello@`, `support@`, catch-all)

## Quick start

```bash
make build      # build to dist/
make dev        # watch mode
make clean      # remove dist/
```

## Structure

```
fikua-website/
├── build.js              ← static site generator
├── Makefile              ← build / dev / deploy helpers
├── package.json
├── wrangler.toml         ← Cloudflare Pages config
├── src/
│   └── index.html        ← single-page template
└── assets/
    ├── css/main.css
    ├── img/
    └── js/main.js
```

## Brand

Shares visual identity with [oriolcanades.com](https://oriolcanades.com) and [lab.fikua.com](https://lab.fikua.com): teal accent, berry highlight, slate neutrals. Light/dark mode.

## Deployment

Pushing to `main` triggers a Cloudflare Pages build.
