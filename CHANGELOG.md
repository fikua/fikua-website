# Changelog

All notable changes to this project will be documented here.
Follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- The privacy policies of fikua.com and Fikua Ohvea say that the e-mail is handled with iCloud Mail, not Google Workspace.
- trust.fikua.com says first what a visitor can do, that Fikua gives no certificates to third parties for now, and that the code can be read but not used without written permission. It and fikua.com say the same state (#27).
- The projects page says that Starflux is in testing, with no version number: starflux.fikua.com says the version (fikua-starflux-web#14).
- fikua.com counts visits and clicks to write with Umami on our own server (`stats.fikua.com`), not with Cloudflare Web Analytics. The contact links open the mail directly: `/correu/` stays for links already sent. The privacy policy says what is kept, for fikua.com, trust.fikua.com and ohvea.fikua.com (#26).
- The privacy policy says which Fikua sites it covers.
- fikua.com and trust.fikua.com have the header and the one-line footer of every Fikua site (`fikua-docs/docs/brand.md`, "Webs"): palette hairline, one cobalt button, and the languages in the footer.
- The legal notice covers every site under fikua.com, and leaves the code to the licence of each repository.
- The links to the projects keep the language of the page. Fikua Ohvea links to its home page.
- fikua.com is the public lab (`fikua-docs/docs/brand.md` 2.0): new home page with the projects and their state. It invites people to write; it makes no commercial offer.
- The contact button opens an e-mail, not a call booking. `/trucada/` stays for links already sent.
- The language menu goes to the same page in the other language.

### Added
- trust.fikua.com counts visits and clicks to write, like fikua.com (#26).
- The legal texts of QR dinàmics and Fikua Ohvea, at `/<lang>/legal/<app>/<doc>/` (`legal/`): every Fikua application uses the texts of fikua.com (fikua-docs `docs/legal/README.md`). The texts are the published ones, unchanged.
- "How I build" (`/ca/com-ho-faig/`, `/es/como-lo-hago/`, `/en/how-i-build/`): the SDD cycle, the gates of each change, the tools and the decisions. It names no version, perimeter product or weakness.
- `trust.fikua.com`, the public page of Fikua Trust, in ca, es and en (`trust/`, a second Worker). The projects page links to it.
- Fikua Ohvea on the projects page, with links to the demo and the web wallet.
- Fikua Trust on the projects page, with three videos with captions in ca, es and en. They were recorded on a local environment, with invented data.
- Projects page (`/ca/projectes/`, `/es/proyectos/`, `/en/projects/`) with QR dinàmics and Starflux.

### Removed
- The example shift-planning tool, the before/after list and the steps with a monthly fee.

### Changed
- Redesign B+ "from the problem to the tool" (UX brief and heuristic evaluation of 2026-12-04): example app window as the hero picture, before/after list, three steps, "who's behind it" with photo, closing band, full footer.
- Copy in first person singular (jo + tu) in ca/es/en; new home title per language.
- Geist font served from fikua.com (no Google Fonts request).
- Phone menu and a language button with a globe icon.

### Removed
- Scroll-reveal animation that hid content until JavaScript ran, and the old hero gradient.

### Changed
- Positioning: "simple software for businesses" in ca/es/en, from `fikua-docs/docs/brand.md`.
- Privacy policy: email is handled by Google Workspace, not Cloudflare Email Routing and Outlook.
- Open Graph image with the new tagline.

### Removed
- Digital identity lab from the home page, footer and Organization schema.
