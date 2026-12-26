# chance. — public website (v3 redesign, 2026-12-26)

Official website for Chance, Warsaw-first. Separate repo (`chance-website`)
so the domain serves the website at root; Chance2 root/`/v1/`/`/v2/` untouched.
**This bundle is prepared, not yet deployed** — deploy by replacing repo root
contents (keep `CNAME`), then verify https://chancedatingapp.pl/ .

## Positioning
**Mniej przesuwania. Więcej życia. / Less swiping. More living.**
Secondary: "Good things start with a chance." Meet someone · Find your people ·
Discover Warsaw together.

## Audit findings fixed in v3
- Tokens had drifted from app (bg/peach/terra differed). Now exact Chance v2
  tokens: bg `#FFF6EC`, bg2 `#FFE9D6`, card `#FFFBF5`, peach `#F6C6A8`,
  peach-soft `#FBE3D3`, terra `#C4664F`, terra-deep `#A94E38`, ink `#403832`,
  radius 22px, pill buttons ≥54px, warm shadows. Muted darkened to `#755C4F`
  (app `#8A7468` fails AA for body text; computed 5.78:1 on bg).
- "DM Sans / DM Serif Display" were referenced but never loaded (app actually
  uses system sans). Now honest stack: system sans + Georgia display serif,
  zero third-party font requests.
- English-first → **Polish-first** default (html lang=pl, Polish title/meta/OG),
  selector persists. EN/UZ/RU/UA kept, 109 keys each, completeness verified.
- Contradictory waitlist (active-looking form + "not open" + join CTAs) removed.
  SQL022 still NOT executed, so **no form, no email collection**; one truthful
  early-access section → Instagram announcement. Restore form only after
  SQL022 + privacy/unsubscribe are ready.
- Hero: 3 anonymized CSS app screens (Discover / Groups+Places / Chat+voice)
  based on real v2 UI; no stock faces, no fake users/counts/testimonials.
- Safety split honestly: In the app / In testing / Before beta. 18+ stated.
  No Privacy/Terms links until real pages exist.
- OG image now 1200×630 PNG (`assets/og.png`); canonical, hreflang pl/x-default,
  JSON-LD WebSite, sitemap lastmod.
- Warm cocoa dark via `prefers-color-scheme` using app cocoa tokens.
- Removed Supabase key/RPC code from public JS (no form to submit).

## Verified locally (2026-12-26)
- `node --check` app.js + i18n.js OK; 109/109 keys × 5 languages, 0 missing/unused.
- 0 broken anchors; only external links: canonical domain + Instagram.
- Contrast computed AA+: ink 10.74, muted 5.78, terra-deep 5.12, button 5.12,
  dark ink 11.95, dark muted 8.07, Warsaw section 8.66.
- Local serve: `/`, CSS, JS, i18n, logo, og.png, robots, sitemap all HTTP 200.
- Page weight ≈ 110 KB total uncompressed (HTML 16K, CSS 12K, JS+i18n 34K, OG 47K).
- NOT verified: real-browser screenshots/console/Lighthouse (no browser in
  build env) — founder phone check + Lighthouse after deploy.

## Blockers before beta invites
Legal Privacy/Terms/Guidelines, contact email mailbox (contact@ chosen, not
verified), SQL022 + unsubscribe before any email collection, automatic
verification provider decision, analytics only with consent.

## Files
index.html · assets/{style.css,app.js,i18n.js,logo.svg,og.png} · robots.txt ·
sitemap.xml · CNAME · DOMAIN-SETUP.md · REDESIGN-AUDIT.md
