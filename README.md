# rsarigumba.github.io — Dream Assurance portfolio variant

Second portfolio for the `rsarigumba` GitHub account. Dream Assurance focused, no Rocket Clicks references.

## What this site contains

- Home: hero (SEO (GEO) Specialist) plus tools stack only
- Case studies: single in-depth Dream Assurance case study (migration, answer-first content, JSON-LD, AI visibility)
- Landing pages hub: present, intentionally empty ("builds in progress") until Dream Assurance page builds are added
- Method page
- About: bio, tools, contact (no experience section)
- Removed: Rocket Clicks content, client case studies/wins, walkthroughs, Download CV CTAs, experience sections, GA tags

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

`review/` holds the 88-check Playwright gate results and screenshots (responsive 390-2560, content removals, metadata).

Deploy pending: create repo `rsarigumba.github.io`, authenticate `gh` as `rsarigumba`, push `main`, set Pages source to `main /docs`.
