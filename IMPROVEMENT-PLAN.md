# fikua.com — Pre-Spike Improvement Plan

_Prepared 2026-06-01, ahead of a publication feature that will bring a wave of
cold first-time visitors. Consolidates three specialist reviews:
UX/UI, Marketing strategy, Copywriting._

Companion file: [COPY-REVIEW.md](./COPY-REVIEW.md) — ready-to-paste copy tables (EN + ES).

The thread running through all three reviews is the same:
**the strongest asset (the OIDF interop proof) is buried, and there's nothing to retain the traffic.** The site is honest and well-built — the work is about surfacing proof and catching attention before it bounces.

---

## Implementation status (2026-06-01)

**Shipped** (built clean, all 11 pages, no unresolved placeholders): FOUC fix,
async fonts, `:focus-visible`, touch-friendly lang dropdown (+`aria-expanded`,
Esc-to-close), hero lead now carries the lab/interop value (EN/ES/CA),
recognition line sharpened to "passed … and were cited", GitHub+LinkedIn follow
nudges (footer + "upcoming" block), email-first "soon" CTA, `hreflang`
alternates with localised slugs, lowercase `fikua` wordmark in titles/body,
JSON-LD `Organization`, skip-link, reduced-motion, per-scheme `theme-color`,
canonical + `twitter:card`, mobile-nav selector fix, `.area-proof`
contrast/size, `lang="sw"` on Swahili words, decorative-logo `alt=""`.

**Also shipped (round 2):**
- **OIDF article link** — recognition line now links "2025 interoperability article" to the official OIDF post (EN/ES/CA).
- **New OG image** — regenerated `og-default.png` (1200×630): compass-star + lowercase "fikua" + "Digital product studio" + "Software that turns complexity into product. / Validated against OpenID Foundation standards." + fikua.com. Source SVG kept at `assets/img/og-default.svg`; rasterized with `sharp` (text uses a system sans fallback, not Inter — fine for an OG card). To re-render after editing the SVG: `npm i --no-save sharp && node -e "require('sharp')('assets/img/og-default.svg',{density:200}).resize(1200,630,{fit:'fill'}).png().toFile('assets/img/og-default.png')"`.

**Still open — needs your review:**
- **H1** — kept "Digital product studio"; flip to a value statement anytime.
- **GitHub org** — confirm `github.com/fikua` is public with visible content (linked in footer + JSON-LD). If it's empty/private at spike time, the link hurts more than it helps.

---

## P0 — do before the spike (small, high-impact)

| # | Change | Source | Effort |
|---|--------|--------|--------|
| 1 | **Kill the dark-mode white flash (FOUC).** Inline a 4-line theme-detection `<script>` in `<head>` of `base.html`, before the stylesheet. Keeps `main.js` for the toggle. | UX F-19 | 5 min |
| 2 | **Make Google Fonts non-render-blocking** (preload+onload swap, or self-host Inter `.woff2`). Directly improves mobile LCP under load. | UX F-16 | 15–30 min |
| 3 | **Add `:focus-visible` styles** (one global block, cobalt outline). WCAG AA; keyboard users from a technical publication will notice its absence. | UX F-10 | 10 min |
| 4 | **Fix the language dropdown on touch** — it's hover-only today. Add a JS click toggle + `aria-expanded`. Broken on every phone. | UX F-02 | 20 min |
| 5 | **Surface the OIDF proof above the fold.** Fold it into the hero lead (see copy table) and/or add a one-line proof callout between hero and "what we do". | Marketing P0-A, UX F-05 | 30 min |
| 6 | **Sharpen the recognition line:** "were validated in" → "passed … and were cited", and **link the OIDF 2025 article.** Turns an assertion into evidence — the #1 line a publication reader checks. | Copy, Marketing 5a | 10 min `[NEEDS: article URL]` |
| 7 | **Fix the OG image / message mismatch.** The shared card reads "Where product vision meets technical depth" but the page says "Digital product studio". Three different messages across card/title/H1. Align the card to the page. | Marketing P0-B | depends on asset |
| 8 | **Add one frictionless follow signal** (GitHub and/or LinkedIn nudge). A spike with no capture mechanism = traffic that never returns. No forms, no data, no legal complexity. | Marketing P0-C / §3 | 30 min `[NEEDS: URLs]` |
| 9 | **Add `hreflang` alternate links** in `<head>` (en/es/ca + x-default) via `build.js`. Without it Google may serve the wrong language / split PageRank during the spike. | UX F-22, Marketing §4 | 20 min |

---

## P1 — soon (this week)

| # | Change | Source |
|---|--------|--------|
| 10 | **Tighten the mobile nav selector** to `.nav-links > a`; remove the dead `:last-of-type` rescue rule. | UX F-01 |
| 11 | **`prefers-reduced-motion` block** — disable transitions + smooth-scroll for motion-sensitive users. | UX F-15 |
| 12 | **Skip-to-content link** (WCAG 2.4.1 Level A). Invisible until focused. | UX F-24 |
| 13 | **Bump `.area-proof` to body size + body color** (dark-mode contrast is borderline; the proof shouldn't read as fine print). | UX F-08, F-11 |
| 14 | **`<em>` Swahili words** — add `lang="sw"` so screen readers pronounce them correctly; consider `<span>` over `<em>` (semantic emphasis vs visual callout). | UX F-12 |
| 15 | **JSON-LD `Organization` schema** in `<head>` — 15-min SEO win if search volume spikes. Name, url, description, Barcelona. No invented data. | Marketing §4 |
| 16 | **`theme-color` per scheme** (light/dark media queries) — currently hardcoded black. | UX F-23 |
| 17 | **Both logo `<img>` carry meaningful `alt`;** set the hidden one to `alt=""`. | UX F-14 |
| 18 | **Copy refinements** from COPY-REVIEW.md — lowercase-wordmark fixes, de-duplicate the "curiosity and real problems" closer (used 2–3×), tighten contact + soon CTAs. | Copy |
| 19 | **One attribution line** naming Oriol in-body — a technical audience values knowing who's behind the work. Not biographical. | Marketing §5d |
| 20 | **Root redirect page** (`src/index.html`) — verify Cloudflare isn't indexing `/` as primary over `/en/`; confirm `noindex` honored. | Marketing §4 |

---

## P2 — nice-to-have

| # | Change | Source |
|---|--------|--------|
| 21 | RSS / changelog feed for the technical audience (build-time generation). | Marketing §3 |
| 22 | Per-language OG images at build time. | UX F-18 |
| 23 | `body { overflow-x: hidden }` to guard the contact-section bleed at 320px. | UX F-04 |
| 24 | "Upcoming" section visual treatment (dim/dashed) so it doesn't read as a stub. | UX F-20 |
| 25 | 404 page heading order; instant vs uneven theme transition. | UX F-13, F-21 |
| 26 | Reconsider the badge copy ("Non-commercial by design. For now.") so it reads intentional, not dormant. | Copy, UX F-09 |

---

## Decisions needed from Oriol (blockers on some P0/P1 items)

1. **H1 swap** — keep "Digital product studio" (category label) or switch to "We turn complexity into product." (value statement). Everything else is independent of this.
2. **`meta.title` wordmark casing** — lowercase `fikua` vs `Fikua` in the browser tab / OG card.
3. **OIDF 2025 article URL** — needed to make the recognition line evidential (item 6).
4. **GitHub / LinkedIn URLs** — needed for the follow nudge (item 8). Confirm the lab code is public if linking GitHub.
5. **`lab.link` wording** — "Visit the laboratory" vs "See the interoperability results" (the latter pulls harder for the article audience).

---

## Brand-rules check (all three reviews): no violations found

Non-commercial stance intact, OIDF framing stays listener-only ("passed"/"cited", never "led/contributed"), no invented metrics. The proposed changes hold the line.
