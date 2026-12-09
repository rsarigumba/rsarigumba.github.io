# rsarigumba.github.io — Dream Assurance portfolio variant

Second portfolio for the `rsarigumba` GitHub account. Dream Assurance focused, no Rocket Clicks references.

## What this site contains

- Home: hero (SEO (GEO) Specialist), Dream Assurance proof dashboard (ribbon plus organic growth, AI Overview coverage, and AI Overview trend cards), single-workflow automation section (Dream Assurance content preflight), and tools stack
- Case studies: single in-depth Dream Assurance case study (migration, answer-first content, JSON-LD, AI visibility) plus earlier role cards for First Page, INITIA Group, and iPrice Group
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

`review/` holds the 94-check Playwright gate results and screenshots (proof and automation kept DA-only, earlier role cards, responsive 390-2560, forbidden-string scans, metadata).

Deploy pending: create repo `rsarigumba.github.io`, authenticate `gh` as `rsarigumba`, push `main`, set Pages source to `main /docs`.
