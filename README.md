# rsarigumba.github.io — Dream Assurance portfolio variant

Second portfolio for the `rsarigumba` GitHub account. Dream Assurance focused, no Rocket Clicks references.

## What this site contains

- Home: hero (SEO (GEO) Specialist), Dream Assurance proof dashboard (1,033 / 237 / 6+ ribbon plus AI feature visibility, ranking tiers, organic growth and UX, and Copilot Share of Authority cards) with replayable animations and an evidence lightbox backed by seven primary-source captures, a two-workflow automation section (11-viewport visual QA and 7-gate content preflight), and the tools stack
- Case studies: single in-depth Dream Assurance case study on the September 2026 spam-update recovery (237 updated URLs, automated QA, November 2026 Core Update results), plus earlier client wins from First Page and iPrice Group
- Landing pages hub: present, intentionally empty ("builds in progress") until Dream Assurance page builds are added
- Method page
- About: bio, Dream Assurance-only automation strip, tools, contact (no experience section)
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

`review/` holds the 115-check Playwright gate results and screenshots (proof animations and evidence lightbox, two-workflow tabs, spam-recovery case study, earlier client wins, responsive 390-2560, forbidden-string and dash scans), plus the live-site validation set (`live-*`).

## Live

Published at https://rsarigumba.github.io/ (Pages source: `main` / `docs`, HTTPS enforced). Current build: `8e6c196` (proof upgrade feature commit `c3f3810`), verified with 101 local checks and 37 live checks covering route status, noindex, proof animations and replay, all four evidence lightbox tabs, both workflow tabs and their run sequences, the spam-recovery case study, zero forbidden strings, zero dashes, and zero console errors.
