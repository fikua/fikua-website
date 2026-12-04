# fikua-website

Corporate website for [fikua.com](https://fikua.com). Static single-page site, deployed to Cloudflare Pages.

## Stack

- HTML/CSS/JS vanilla — no frameworks
- Geist font, self-hosted in `assets/fonts/` (SIL OFL, licence next to the file)
- Node build script (`build.js`) — emits `dist/`
- Hosted on Cloudflare Pages
- Email via Google Workspace: `hola@fikua.com` is the only public address (`hello@` is an alias). Texts and contact data come from `fikua-docs/docs/brand.md`.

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

Joan Miró palette — vermilion `#E1241A`, cobalt `#1A4C9C`, cadmium yellow `#F6C915`, black `#1A1A1A`, warm paper `#FCFCFC`. Compass-star logo (north–south needle + six-spoke star). Body type: Inter. Light (paper) / dark (black) mode. Full brand system in `life-system/projects/fikua/brand-guidelines.md`.

## Deployment

Pushing to `main` triggers a Cloudflare Pages build.
