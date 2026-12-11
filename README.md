# rsarigumba.github.io — Dream Assurance portfolio variant

Second portfolio for the `rsarigumba` GitHub account. Dream Assurance focused, no Rocket Clicks references.

## What this site contains

- Home: hero (SEO (GEO) Specialist), Dream Assurance proof dashboard (1,033 / 237 / 6+ ribbon plus AI feature visibility, ranking tiers, organic growth and UX, and Copilot Share of Authority cards) with replayable animations and an evidence lightbox backed by seven primary-source captures, a three-workflow automation section (Technical Site Audit with a real 832-URL Screaming Frog crawl, five-slide evidence reel, and sanitized workbook download; 7-gate Content Preflight QA; and 11-viewport visual QA), and the tools stack
- Case studies: single in-depth Dream Assurance case study on the September 2026 spam-update recovery (237 updated URLs, automated QA, November 2026 Core Update results), plus earlier client wins from First Page and iPrice Group
- Landing page gallery at top-level /landing-pages/: four Dream Assurance builds (agency trust page, resource template, commercial hub, long-form guide) with intent-specific accent variants; the old /work/landing-pages/ URL redirects client-side to the new hub
- Method page
- About: bio, interactive code-to-page split-wipe strip (real preflight HTML/JSON-LD against the shipped page, auto-glide with hover pause, drag, and keyboard control), tools, contact (no experience section)
- Removed: Rocket Clicks content, client case studies/wins, walkthroughs, Download CV CTAs, GA tags

Resume variant: `resume/Reymart-Sarigumba-SEO-GEO-Specialist-DA.pdf` (DA full-time Dec 2023 - Dec 2026 per user-confirmed history; Rocket Clicks omitted; earlier roles retained).

## Build

```bash
cd site
npm install
npm run build
rm -rf ../docs && cp -R out ../docs
```

Pages publishes `/docs` on `main`.

## QA

`review/` holds the 115-check Playwright gate results, the 13-check About split-wipe interaction suite, the 66-check landing gallery suite (including a no-3xx internal link audit), the 43-check Technical Site Audit workflow suite, the 255-check workflow viewport matrix (14 widths, 320px to 3440px), and screenshots (proof animations and evidence lightbox, three-workflow tabs, audit evidence reel, spam-recovery case study, earlier client wins, responsive 320-3440, forbidden-string and dash scans), plus the live-site validation set (`live-*`).

## Live

Published at https://rsarigumba.github.io/ (Pages source: `main` / `docs`, HTTPS enforced). Current build: `7871bcf`. The home workflows section runs three live Dream Assurance workflows in one desktop row: Technical Site Audit (832-URL Screaming Frog crawl, 434 live pages, 25 SEO issue types, five-slide evidence reel, sanitized 39-sheet workbook download, and PageSpeed & Performance (Lab)), Content Preflight QA (7 gates), and 11-Viewport Visual QA (11 breakpoints). Post-deploy QA: 255/255 workflow matrix checks across 14 widths (320px to 3440px), 43/43 audit workflow checks, and 42/42 site interaction checks. The downloadable workbook uses 4xx errors, PSI, and PageSpeed & Performance (Lab) labels with profile URLs and names redacted. Earlier suites retained: 165/165 all-route viewport checks, 115/115 full-site regression checks, 13/13 About split-wipe checks, and 66/66 landing gallery checks including a no-3xx internal link audit.
