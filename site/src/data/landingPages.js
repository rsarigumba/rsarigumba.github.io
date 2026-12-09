export const LANDING_FILTERS = ["All", "Branding", "Lead magnet", "Service hub", "Blog template"];

export const LANDING_PAGES = [
  {
    slug: "dream-assurance-about",
    index: "01",
    intentVariant: "trust",
    client: "Dream Assurance",
    chip: "Branding",
    title: "About Our Agency: independent proof and verification",
    shortTitle: "About Our Agency",
    sector: "Independent insurance agency",
    sectorGroup: "Insurance",
    pageType: "Brand & trust page",
    summary:
      "An independent agency overview page for Dream Assurance, rebuilt to replace broken stat counters with live licensing proof, carrier comparison clarity, and direct office verification.",
    intro:
      "Dream Assurance is an independent insurance agency in Overland Park, Kansas, licensed across 36 states. The legacy about page relied on generic agency boilerplate and JavaScript stat counters that rendered as zero on load, undermining trust right when prospects were checking whether the agency was legitimate. I rebuilt the page around verifiable agency proof, an independent-vs-captive comparison table, and clear routing to personal, commercial, and specialty divisions.",
    challenge:
      "Insurance buyers landing on an about page are usually trying to confirm two things fast: whether the agency is real and licensed in their state, and how an independent advisor differs from a single-carrier agent. The old Elementor layout buried both answers under generic copy and broken animated counters.",
    brief: [
      [
        "Audience",
        "Business owners, families, and commercial prospects verifying Dream Assurance before requesting a quote or sharing declarations pages.",
      ],
      [
        "Goal",
        "Establish immediate credibility with static licensing and review proof, explain the independent agency advantage clearly, and route visitors to quotes, team profiles, or the Service Center.",
      ],
      [
        "Constraint",
        "Preserve the familiar brand rhythm inside WordPress and Elementor while removing broken counter scripts, legacy boilerplate, and unverified claims.",
      ],
    ],
    execution: [
      {
        title: "Static agency proof bar",
        body: "Replaced the broken JavaScript stat counters with a static proof bar highlighting 36 licensed states, a 5.0-star rating across 158 verified Google reviews, the Overland Park office, and the active Kansas LLC registration.",
      },
      {
        title: "Independent-vs-captive table",
        body: "Added a four-row comparison table showing how multi-carrier access, renewal flexibility, policy form review, and multi-line coordination work compared to a captive agent.",
      },
      {
        title: "Three-step review walkthrough",
        body: "Structured the dark-navy mid-page band around what actually happens during a review: contract and declarations checks, side-by-side carrier comparisons, and ongoing COI support.",
      },
      {
        title: "Division routing grid",
        body: "Organized personal insurance, business insurance, 85+ industry programs, and dedicated trucking and aviation divisions into a single scannable hub section.",
      },
      {
        title: "Direct verification module and native FAQs",
        body: "Built a dedicated verification section with the Kansas Secretary of State entity ID, physical address, hours, and full 36-state list, paired with a native HTML <details> FAQ accordion and synced JSON-LD schema.",
      },
    ],
    architecture: [
      ["Hero", "Dark-navy split opening with Overland Park independent agency positioning and dual CTAs to request a quote or meet the team."],
      ["Static proof bar", "Verified licensing scope, Google rating, office location, and legal entity details with zero counter-script dependencies."],
      ["Independent advantage", "Overview copy and a four-row Independent vs. Captive comparison table."],
      ["Coverage review process", "Dark-navy split band detailing contract review, side-by-side carrier matching, and ongoing COI support."],
      ["Mid-page conversion strip", "High-contrast crimson banner prompting visitors to compare coverage with an independent advisor."],
      ["Coverage hub grid", "Three-card directory routing visitors to Personal Insurance, Business Insurance, and 85+ Industry programs."],
      ["Agency verification block", "Public registry ID, Overland Park NAP, office hours, and the complete 36-state licensing list."],
      ["Native FAQ accordion", "Four verification and licensing questions built with native <details> markup and matching FAQPage schema."],
    ],
    outcome: [
      "Prospects can verify the agency's Kansas LLC registration, 36-state licensing footprint, and Overland Park office details without leaving the page.",
      "Removing the animated JavaScript counters eliminated zero-value render bugs and kept core trust proof visible on first paint.",
      "First-time visitors have clean paths into personal lines, commercial coverage, team profiles, and the self-service COI portal from one hub.",
    ],
    tools: [
      "HTML/CSS",
      "WordPress / Elementor",
      "WPCode",
      "AboutPage + FAQPage JSON-LD",
      "Responsive QA",
    ],
    accent: "#c9973e",
    heroAccent: "#e5b869",
    heroFrom: "#0b1a2e",
    heroTo: "#182f4c",
    images: [
      {
        src: "/landing-pages/dream-assurance-about/section-1.webp",
        caption: "Dark-navy hero and static agency proof bar replacing broken counter scripts",
      },
      {
        src: "/landing-pages/dream-assurance-about/section-2.webp",
        caption: "Independent vs. Captive comparison table and three-step coverage review process",
      },
      {
        src: "/landing-pages/dream-assurance-about/section-3.webp",
        caption: "Agency verification block with 36-state licensing list and native FAQ accordion",
      },
    ],
    built: "Nov 26, 2026",
    builtShort: "Nov 2026",
  },
  {
    slug: "dream-assurance-builders-risk-guide",
    index: "02",
    intentVariant: "speed",
    client: "Dream Assurance",
    chip: "Lead magnet",
    title: "Builder's Risk Guide: lead magnet and resource template",
    shortTitle: "Builder's Risk Guide Template",
    sector: "Commercial insurance",
    sectorGroup: "Insurance",
    pageType: "Lead magnet & resource template",
    summary:
      "A lead magnet and resource template built for Dream Assurance, stripping heavy page-builder bloat to hit strong PageSpeed Insights scores while capturing Builder's Risk checklist leads.",
    intro:
      "Dream Assurance needed a reusable resource and blog template that loaded fast on mobile without fighting Elementor's nested wrappers and script overhead. Using the Builder's Risk Proof-of-Coverage Guide as the flagship build, I engineered a lean semantic HTML and scoped CSS template tuned for PageSpeed Insights, pairing an eager high-priority lead layout and inline lead form with zero-JavaScript accordions and inline SVG icons.",
    challenge:
      "Standard WordPress blog and resource templates on the site carried heavy CSS bundles, un-sized media, and script-driven accordions that dragged down mobile PageSpeed Insights scores and caused layout shift. The new template had to look editorial, gate a printable Builder's Risk worksheet cleanly, and keep Core Web Vitals in the green.",
    brief: [
      [
        "Audience",
        "Construction owners, general contractors, and lenders preparing Builder's Risk proof-of-coverage requests on desktop or mobile from a jobsite.",
      ],
      [
        "Goal",
        "Ship a lightweight, repeatable blog and resource template with strong PageSpeed Insights performance and a frictionless checklist unlock flow.",
      ],
      [
        "Constraint",
        "Avoid bloated Elementor widget stacks and third-party UI libraries while keeping the layout easy to reuse across future insurance guides and blog posts.",
      ],
    ],
    execution: [
      {
        title: "LCP-tuned hero image",
        body: "Set explicit width and height attributes with eager loading, high fetch priority, and async decoding on the guide cover so the largest contentful element paints fast with zero layout shift.",
      },
      {
        title: "Scoped CSS over nested builders",
        body: "Replaced multi-layer Elementor containers with clean semantic section blocks and lightweight scoped CSS to cut DOM depth and render-blocking weight.",
      },
      {
        title: "Inline SVG iconography",
        body: "Built the preparation and role icons as lightweight inline SVGs instead of loading external icon font packs or extra image requests.",
      },
      {
        title: "Zero-JS FAQ accordions",
        body: "Used native HTML <details> and <summary> elements for the five proof-of-coverage FAQs, removing accordion JavaScript while keeping full keyboard accessibility and FAQPage schema parity.",
      },
      {
        title: "Integrated lead and service routing",
        body: "Placed the Forminator email unlock card above the fold beside the cover, then added direct bridges to the Builder's Risk service page, existing-client Service Center, and quote flow.",
      },
    ],
    architecture: [
      ["Split editorial lead", "High-priority guide cover paired with H1, concise summary, Builder's Risk service bridge, and inline Forminator checklist form."],
      ["Preparation checklist grid", "Three-column breakdown covering project details, required party wording, and supporting documents."],
      ["Role-based guidance", "Targeted cards for owners and developers, general contractors, and lenders, linked to the buyer-responsibility guide."],
      ["Native FAQ accordion", "Five proof-of-coverage questions rendered in zero-JS <details> markup with verbatim JSON-LD schema."],
      ["Existing-client service strip", "Direct links to report a claim, request a policy change, or open the Service Center."],
      ["Closing conversion band", "Dual-action footer CTA to request a Builder's Risk quote or call an advisor directly."],
    ],
    outcome: [
      "The upgraded blog and resource template architecture helped lift sitewide Core Web Vitals performance from 73/100 to 86/100, cutting CLS by 84.7% (0.085 to 0.013) with 1.7s LCP, 160ms INP, and zero JavaScript errors.",
      "Replacing Elementor accordion widgets and icon fonts with native <details> markup and inline SVGs removed unnecessary render-blocking overhead across mobile viewports.",
      "Owners, contractors, and lenders can unlock the printable worksheet from the first screen or jump straight into a Builder's Risk quote review.",
    ],
    tools: [
      "Semantic HTML/CSS",
      "PageSpeed / CWV tuning",
      "Forminator",
      "Inline SVG",
      "FAQPage JSON-LD",
    ],
    accent: "#2d8a68",
    heroAccent: "#5cc49c",
    heroFrom: "#0e1f1c",
    heroTo: "#1a3832",
    images: [
      {
        src: "/landing-pages/dream-assurance-builders-risk-guide/section-1.webp",
        caption: "LCP-tuned split lead with eager cover image and inline Forminator checklist unlock",
      },
      {
        src: "/landing-pages/dream-assurance-builders-risk-guide/section-2.webp",
        caption: "Preparation checklist and project-role cards using lightweight inline SVG icons",
      },
      {
        src: "/landing-pages/dream-assurance-builders-risk-guide/section-3.webp",
        caption: "Zero-JS native FAQ accordion, existing-client service strip, and quote CTA band",
      },
    ],
    built: "Jul 12, 2026",
    builtShort: "Jul 2026",
  },
  {
    slug: "dream-assurance-business-insurance",
    index: "03",
    intentVariant: "pillar",
    client: "Dream Assurance",
    chip: "Service hub",
    title: "Business Insurance: Kansas City and 36-state commercial hub",
    shortTitle: "Business Insurance Hub",
    sector: "Commercial insurance",
    sectorGroup: "Insurance",
    pageType: "Commercial pillar hub",
    summary:
      "The flagship commercial insurance pillar page for Dream Assurance, organizing Kansas and Missouri statutory rules, cost ranges, 16 coverage lines, and 85+ industries into one conversion hub.",
    intro:
      "As Dream Assurance's primary commercial landing page, /business-insurance/ had to do heavy lifting for both Kansas City local searchers and multi-state buyers. I rebuilt the hub around direct statutory answers for Kansas and Missouri, scannable small-business cost tables, expandable coverage and industry directories, and a five-step quoting walkthrough backed by 20+ appointed carriers.",
    challenge:
      "Commercial buyers arrive with completely different starting points. Some need to check state workers' compensation thresholds, others want rough BOP pricing, and many just want to confirm whether the agency writes their specific trade. A flat list of services failed to answer those questions or route visitors cleanly into the right coverage page.",
    brief: [
      [
        "Audience",
        "Small and mid-sized business owners in Kansas City and across 36 licensed states comparing commercial policies or fulfilling lease and contractor COI requirements.",
      ],
      [
        "Goal",
        "Answer statutory and pricing questions upfront, showcase multi-carrier depth, and route visitors cleanly to 16 commercial lines, 85+ industries, or a same-day quote request.",
      ],
      [
        "Constraint",
        "Keep a dense pillar hub readable and fast across 11 viewports from 320px mobile to 2560px desktop without horizontal overflow or cluttered tables.",
      ],
    ],
    execution: [
      {
        title: "Answer-first hero and carrier marquee",
        body: "Paired dual quote and phone CTAs with 36-state proof, the 5.0 Google rating badge, and a 20+ carrier logo bar including Chubb, Travelers, CNA, Nationwide, and Hiscox.",
      },
      {
        title: "Kansas vs. Missouri statutory table",
        body: "Built a side-by-side table contrasting Kansas and Missouri workers' compensation and commercial auto thresholds with direct statute citations (K.S.A. 44-505, RSMo 287.030).",
      },
      {
        title: "Commercial cost reference table",
        body: "Added a seven-line pricing table covering BOP, general liability, workers' comp, commercial auto, E&O, cyber, and umbrella ranges alongside the rating factors that move each premium.",
      },
      {
        title: "Expandable coverage and industry directories",
        body: "Grouped 16 core commercial lines and 24 high-demand industry programs behind progressive disclosure toggles to keep scroll depth manageable while preserving internal links.",
      },
      {
        title: "Five-step quoting process and multi-state block",
        body: "Mapped the path from one commercial application to active policy and ACORD 25 certificate delivery, followed by an eight-question commercial FAQ section.",
      },
    ],
    architecture: [
      ["Hero and trust bar", "Kansas City commercial positioning, dual quote and call CTAs, 36-state badge, and 20+ carrier marquee."],
      ["Statutory requirements table", "Side-by-side Kansas and Missouri legal triggers for workers' compensation and commercial auto liability."],
      ["Contract requirements strip", "Concise breakdown of what landlords, SBA lenders, general contractors, and enterprise clients require."],
      ["Commercial cost table", "Seven-row planning guide showing typical annual ranges and pricing drivers."],
      ["16-line coverage grid", "Expandable cards routing into General Liability, BOP, COI, Workers' Comp, Auto, Cyber, Bonds, and specialty lines."],
      ["Industry directory hub", "Featured Small Business Insurance callout plus 24 expandable industry chips linking to the 85+ industry catalog."],
      ["Quoting process and 36-state support", "Five-step workflow from intake to ACORD 25 certificate management."],
      ["Commercial FAQ and closing CTA", "Eight high-intent commercial questions above a final quote and phone band."],
    ],
    outcome: [
      "Top rebuilt commercial pages reached 92 to 94 in Microsoft Clarity Core Web Vitals scores while passing 11-viewport responsive QA from 320px to 2560px with zero overflow.",
      "Business owners on both sides of State Line Road can check Kansas and Missouri legal triggers, ballpark seven coverage lines, and jump straight to their trade or quote form from one hub.",
      "Progressive disclosure toggles kept all 16 coverage lines and 24 featured industries accessible without turning the mobile view into an endless wall of cards.",
    ],
    tools: [
      "HTML/CSS",
      "WordPress / Elementor",
      "Playwright 11-viewport QA",
      "Commercial schema",
      "Responsive tables",
    ],
    accent: "#c84b31",
    heroAccent: "#f08a6c",
    heroFrom: "#14161a",
    heroTo: "#232830",
    images: [
      {
        src: "/landing-pages/dream-assurance-business-insurance/section-1.webp",
        caption: "Commercial hero, 36-state proof strip, and appointed carrier marquee",
      },
      {
        src: "/landing-pages/dream-assurance-business-insurance/section-2.webp",
        caption: "Kansas vs. Missouri statutory table and seven-line commercial cost benchmarks",
      },
      {
        src: "/landing-pages/dream-assurance-business-insurance/section-3.webp",
        caption: "Expandable 16-line coverage grid, 24 featured industries, and five-step quoting flow",
      },
    ],
    built: "Dec 1, 2026",
    builtShort: "Dec 2026",
  },
  {
    slug: "dream-assurance-bpp-guide",
    index: "04",
    intentVariant: "editorial",
    client: "Dream Assurance",
    chip: "Blog template",
    title: "Business Personal Property Guide: answer-first coverage reference",
    shortTitle: "BPP Insurance Guide",
    sector: "Commercial insurance",
    sectorGroup: "Insurance",
    pageType: "Long-form coverage guide",
    summary:
      "An answer-first commercial coverage guide for Business Personal Property (BPP) insurance, structured with comparison tables, worked coinsurance math, and schema for organic and AI search.",
    intro:
      "Commercial tenants often assume their landlord's building policy covers their inventory, fixtures, and point-of-sale hardware. I built this long-form BPP guide as part of Dream Assurance's BOP and commercial property cluster, structuring every section around direct answers, scannable comparison tables, primary NFPA and FEMA citations, and a worked coinsurance calculation so both human readers and AI search engines could pull accurate policy mechanics immediately.",
    challenge:
      "Most insurance blog posts on Business Personal Property bury the definition under filler and skip the underwriting math that actually hurts business owners at claim time. The page needed to rank for informational BPP queries, earn AI search citations, and hand off readers naturally into a BOP or commercial property coverage review.",
    brief: [
      [
        "Audience",
        "Retail owners, cafe and salon operators, and office tenants leasing commercial space who need to set accurate contents limits.",
      ],
      [
        "Goal",
        "Capture organic and AI search visibility for BPP queries while giving business owners a practical framework to value inventory and avoid coinsurance penalties.",
      ],
      [
        "Constraint",
        "Keep dense ISO CP 00 10 policy concepts accurate and easy to scan on mobile without turning the guide into legal jargon.",
      ],
    ],
    execution: [
      {
        title: "Answer-first Key Takeaways box",
        body: "Opened with a four-point Quick Summary covering what BPP insures, how it sits inside a BOP or Commercial Property policy, off-site and flood gaps, and coinsurance risk.",
      },
      {
        title: "Primary-source coverage and exclusions",
        body: "Grouped movable assets into five standard BPP categories and six common exclusions backed by NFPA structure-fire data and FEMA NFIP flood guidance.",
      },
      {
        title: "Dual comparison tables",
        body: "Added two structured tables comparing policy containers (BOP vs. Standalone Commercial Property vs. Inland Marine) and valuation methods (RCV vs. ACV vs. Selling Price).",
      },
      {
        title: "Worked coinsurance example",
        body: "Walked through a concrete $200,000 retail store scenario with an 80% coinsurance clause so readers can see exactly how underinsuring cuts a $40,000 water loss payout down to 62.5%.",
      },
      {
        title: "Pre-renewal checklist and synced FAQs",
        body: "Closed with a five-document renewal preparation list, a direct Overland Park review CTA, and five FAQs paired with verbatim FAQPage JSON-LD.",
      },
    ],
    architecture: [
      ["Article header and Key Takeaways", "Category tags, read time, and a four-bullet Quick Summary box positioned above the fold."],
      ["Coverage categories", "Five standard movable asset groups under ISO CP 00 10 with NFPA fire-loss context."],
      ["Exclusions breakdown", "Six standard property exclusions paired with FEMA NFIP flood context."],
      ["Policy container matrix", "Three-row comparison table matching business profiles to BOP, Commercial Property, or Inland Marine."],
      ["Inventory valuation and RCV vs. ACV", "Five-step room-by-room valuation checklist followed by a three-row valuation basis table."],
      ["Coinsurance math and endorsements", "Worked $200,000 claim-penalty walkthrough plus Peak Season and Agreed Value mechanics."],
      ["Pre-renewal checklist and CTA", "Five documents to gather before comparing carriers, paired with quote and phone actions."],
      ["FAQ section", "Five BPP tenant, valuation, coinsurance, and off-premises questions with synced FAQPage schema."],
    ],
    outcome: [
      "Earned 606 web impressions, 158 AI impressions, and an 8.6 average position in Google Search Console right after its November 29 publish window, alongside a new #11 ranking for \"what is business personal property insurance\".",
      "Structured tables, worked coinsurance math, and answer-first section openers gave both search engines and commercial tenants immediate clarity on RCV vs. ACV and lease obligations.",
      "Readers move cleanly from learning BPP mechanics into comparing a BOP, standalone commercial property policy, or inland marine add-on with the Overland Park team.",
    ],
    tools: [
      "HTML/CSS",
      "AEO / GEO structure",
      "Primary-source fact-checking",
      "FAQPage JSON-LD",
      "Responsive tables",
    ],
    accent: "#4a78c2",
    heroAccent: "#8ab4f8",
    heroFrom: "#121826",
    heroTo: "#1f2b44",
    images: [
      {
        src: "/landing-pages/dream-assurance-bpp-guide/section-1.webp",
        caption: "Article header and four-point Key Takeaways box built for fast scanning and AI extraction",
      },
      {
        src: "/landing-pages/dream-assurance-bpp-guide/section-2.webp",
        caption: "Policy container matrix and RCV vs. ACV valuation comparison tables",
      },
      {
        src: "/landing-pages/dream-assurance-bpp-guide/section-3.webp",
        caption: "Worked $200,000 coinsurance calculation, pre-renewal checklist, and FAQ section",
      },
    ],
    built: "Nov 29, 2026",
    builtShort: "Nov 2026",
  },
];

export function getLandingPage(slug) {
  return LANDING_PAGES.find((page) => page.slug === slug);
}
