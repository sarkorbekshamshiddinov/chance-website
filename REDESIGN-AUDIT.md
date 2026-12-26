# Chance website redesign — audit & report (2026-12-26)

## Before (live v2 website)
English-first; hero "Good things start with a chance."; 2 phone mockups;
pillars/how/features/Warsaw/safety; waitlist form that looked active while
backend (SQL022) was not executed; multiple competing CTAs (Join waitlist /
Join the Warsaw beta / Join the founding list); tokens close to but not equal
to app; DM fonts named but never loaded; OG image SVG.

## App reference (Chance v2, verified in source)
Tokens bg #FFF6EC, bg2 #FFE9D6, card #FFFBF5, peach #F6C6A8, peach-soft
#FBE3D3, terra #C4664F, terra-deep #A94E38, ink #403832, muted #8A7468,
radius 22px, pill gradient buttons, glass pill bars, system sans font,
cocoa dark #3D2C28 / true black themes. Note: prompt's styles.css URL is
wrong — real file is v2/style.css.

## After (v3, prepared — NOT deployed)
Polish-first; hero "Mniej przesuwania. Więcej życia."; one primary CTA
"Wczesny dostęp / Get early access" (nav, hero, Warsaw, footer) → honest
early-access section (waitlist closed, Instagram announcement, no form);
3 anonymized app screens; difference pillars; feature→benefit grid (only
built features: discovery choices, text-with-like, voice, groups, 175 places
verified catalog, snooze); groups/community; Warsaw section with verified
175; safety In app/In testing/Before beta; FAQ 8 verified answers; footer
with only real links. Exact app tokens, Georgia display serif, cocoa dark,
reduced-motion, skip link, focus states, 44px+ targets, responsive
320/360/640/1024+ breakpoints, no horizontal overflow by construction.

## Tests
JS syntax OK; i18n 109×5 complete; anchors 0 broken; contrast AA computed
(5.12–11.95); local HTTP 200 all assets; ~110KB total. No real browser /
Lighthouse / screenshots available in build env — verify after deploy.

## Deploy
Replace `sarkorbekshamshiddinov/chance-website` main root with bundle
contents (keep CNAME=chancedatingapp.pl), wait Pages, verify title
"chance. — randki i poznawanie ludzi w Warszawie", phone check, then update
Instagram bio link if needed (already domain). Chance2 untouched.
