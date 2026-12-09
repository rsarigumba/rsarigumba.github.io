# rsarigumba.github.io — Dream Assurance portfolio variant

Second portfolio for the `rsarigumba` GitHub account. Dream Assurance focused, no Rocket Clicks references.

## What this site contains

- Home: hero (SEO (GEO) Specialist), Dream Assurance proof dashboard (ribbon plus organic growth, AI Overview coverage, and AI Overview trend cards), single-workflow automation section (Dream Assurance content preflight), and tools stack
- Case studies: single in-depth Dream Assurance case study (migration, answer-first content, JSON-LD, AI visibility) plus earlier client wins from First Page and iPrice Group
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

`review/` holds the 95-check Playwright gate results and screenshots (proof and automation kept DA-only, earlier client wins, responsive 390-2560, forbidden-string scans, metadata), plus the live-site validation set (`live-*`).

## Live

Published at https://rsarigumba.github.io/ (Pages source: `main` / `docs`, HTTPS enforced). Live validation: 31/31 checks passed, including route status, noindex, single DA workflow, DA proof ribbon, earlier client wins, and zero console errors.
