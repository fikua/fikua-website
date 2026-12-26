# trust.fikua.com

Public page of Fikua Trust, in Catalan, Spanish and English. Static, no Worker code and no cookies. It counts visits and clicks to write (`../measure.js`). It is a second Cloudflare Worker of this repository: `.github/workflows/deploy.yml` publishes every folder that has a `wrangler.toml`.

```bash
node build.js   # emits dist/
```

- `content.js`: the texts of this page.
- `../content/<lang>.json`: the note, the problem, the state and the videos, shared with the projects page of fikua.com.
- `../assets`: the CSS, the font, the logo, the picture and the videos of fikua.com. `src/trust.css` adds what is only here.

A push deploys this page only when a file of `trust/` changes. After a change of something shared, run the Deploy workflow by hand: it publishes both sites.
