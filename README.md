# fikua-website

Corporate website for [fikua.com](https://fikua.com). Static single-page site, deployed to Cloudflare Workers (Static Assets).

## Stack

- HTML/CSS/JS vanilla — no frameworks
- Geist font, self-hosted in `assets/fonts/` (SIL OFL, licence next to the file)
- Node build script (`build.js`) — emits `dist/`
- Hosted on Cloudflare Pages
- Email via iCloud Mail (custom domain): `hola@fikua.com` is the only public address (`hello@` is an alias). Texts and contact data come from `fikua-docs/docs/brand.md`.

## Quick start

```bash
make build      # build to dist/
make dev        # watch mode
make clean      # remove dist/
npm ci && npx playwright install chromium && npm test   # acceptance tests
```

`measure.js`: the visit counts (Umami on our own server). A web may be measured only after the published privacy policy names it.

## Structure

```
fikua-website/
├── build.js              ← static site generator
├── Makefile              ← build / dev / deploy helpers
├── package.json
├── wrangler.toml         ← Cloudflare Worker config (name, domain, assets)
├── src/
│   └── index.html        ← single-page template
└── assets/
    ├── css/main.css
    ├── img/
    └── js/main.js
```

`trust/` is a second website, [trust.fikua.com](https://trust.fikua.com), with its own Worker. See `trust/README.md`.

## Brand

Joan Miró palette — vermilion `#E1241A`, cobalt `#1A4C9C`, cadmium yellow `#F6C915`, black `#1A1A1A`, warm paper `#FCFCFC`. Compass-star logo (north–south needle + six-spoke star). Body type: Inter. Light (paper) / dark (black) mode. Full brand system in `life-system/projects/fikua/brand-guidelines.md`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: it builds `dist/` with `node build.js` and publishes it with `wrangler deploy` (shared `worker-deploy.yml` of `fikua-platform-ci-workflows`, fikua-docs ADR 0019).

## License

Proprietary, source available. You may read the code; any other use needs prior written permission. See [LICENSE](LICENSE). Licensing contact: <hola@fikua.com>.
