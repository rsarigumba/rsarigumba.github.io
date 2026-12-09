export const PROOF_SOURCES = {
  ai: {
    eyebrow: "PRIMARY SOURCE · GOOGLE SEARCH CONSOLE + SEMRUSH",
    title: "Google AI feature visibility",
    meta: "Dream Assurance Group · GSC US Generative AI Features (Nov 4 to Dec 3 vs. Oct 5 to Nov 3, 2026) + Semrush Dec 8",
    tabs: [
      {
        label: "GSC AI Features",
        caption: "Google Search Console US Generative AI Features comparison showing impressions rising from 8,462 to 31,690 (+274.5%, 3.74x) and clicks climbing from 34 to 90 (+164.7%).",
        img: "/images/proof-sources/gsc-ai-features.jpg",
        alt: "Google Search Console US Generative AI Features comparison screenshot",
        pills: ["Impressions: <strong>8,462 → 31,690</strong>", "Clicks: <strong>34 → 90 (+164.7%)</strong>", "Global AI click share: <strong>39%</strong>"],
      },
      {
        label: "Semrush AI Overview",
        caption: "Semrush AI Visibility overview (Dec 8, 2026) verifying US LLM mentions growing from 1 to 8 (+700%), split across 4 Google AI Overviews and 4 AI Mode mentions.",
        img: "/images/proof-sources/semrush-ai-visibility.jpg",
        alt: "Semrush AI Visibility Overview screenshot for Dream Assurance",
        pills: ["US LLM Mentions: <strong>1 → 8 (+700%)</strong>", "AI Overviews: <strong>4</strong>", "AI Mode: <strong>4</strong>"],
      },
    ],
  },
  rankings: {
    eyebrow: "PRIMARY SOURCE · SEMRUSH POSITION TRACKING (275 KWS)",
    title: "Tracked ranking tiers",
    meta: "Dream Assurance Group · Semrush Position Tracking US (Nov 4 to Dec 9, 2026)",
    tabs: [
      {
        label: "Semrush Dashboard",
        caption: "Live Semrush SEO Dashboard captured Dec 9, 2026 confirming 15.28% Position Tracking Visibility (+389.86% in 30 days), 46 Top-10 keywords, and 88% Site Health (-6 errors).",
        img: "/images/proof-sources/semrush-seo-dashboard.jpg",
        alt: "Semrush SEO Dashboard showing 15.28 percent Visibility and 88 percent Site Health",
        pills: ["Visibility: <strong>15.28% (+389.9%)</strong>", "Top 10: <strong>46 keywords</strong>", "Site Health: <strong>88% (-6 errors)</strong>"],
      },
      {
        label: "275-KW Export Table",
        caption: "Verified 30-day tier progression exported from Semrush Position Tracking (275 tracked commercial insurance keywords, Nov 4 vs. Dec 9, 2026).",
        table: [
          ["Ranked Keywords (Top 100)", "55", "96", "+74.5% (+41 KWs)"],
          ["Top 20 Positions", "25", "61", "2.4x (+36 KWs)"],
          ["Top 10 Positions", "20", "46", "2.3x (+26 KWs)"],
          ["Top 3 Positions", "9", "41", "4.6x (+32 KWs)"],
          ["Google AI Overviews", "7", "40", "5.7x (+33 KWs)"],
          ["Visibility Index", "3.12%", "15.28%", "+389.9% (7.3x bvia.com)"],
        ],
        pills: ["Tracked set: <strong>275 US keywords</strong>", "Nearest competitor: <strong>bvia.com (2.1%)</strong>"],
      },
    ],
  },
  organic: {
    eyebrow: "PRIMARY SOURCE · MICROSOFT CLARITY + GSC + GA4",
    title: "Organic growth and UX",
    meta: "Dream Assurance Group · GSC US Web + GA4 Organic + Microsoft Clarity (Nov 4 to Dec 9, 2026)",
    tabs: [
      {
        label: "Clarity CWV (86/100)",
        caption: "Microsoft Clarity Performance Overview (Dec 9, 2026) showing real-user Core Web Vitals score at 86/100 (+13 pts), LCP at 1.7s, INP at 160ms, and CLS at 0.013 (-84.7%).",
        img: "/images/proof-sources/clarity-cwv-overview.jpg",
        alt: "Microsoft Clarity Performance Overview showing 86 out of 100 score and 0.013 CLS",
        pills: ["CWV Score: <strong>86/100 (+13)</strong>", "LCP: <strong>1.7s</strong>", "INP: <strong>160ms</strong>", "CLS: <strong>0.013</strong>"],
      },
      {
        label: "GSC US YoY",
        caption: "Google Search Console US Web comparison verifying +228% YoY impressions (167,317 total) and +53.8% YoY clicks (156 to 240). Aligned Nov 4 to Dec 3 triple-check across GSC, GA4, and Clarity reconciles within 0.7% variance.",
        img: "/images/proof-sources/gsc-us-search.jpg",
        alt: "Google Search Console US Web Search comparison screenshot",
        pills: ["GSC MoM: <strong>+25.4%</strong>", "GA4 MoM: <strong>+25.8%</strong>", "Clarity MoM: <strong>+26.1%</strong>", "Variance: <strong>0.7%</strong>"],
      },
    ],
  },
  copilot: {
    eyebrow: "PRIMARY SOURCE · MICROSOFT CLARITY AI VISIBILITY",
    title: "Microsoft Copilot Share of Authority",
    meta: "Dream Assurance Group · Microsoft Clarity AI Visibility (Nov 9 to Dec 8 vs. Oct 10 to Nov 8, 2026)",
    tabs: [
      {
        label: "Clarity SoA Export",
        caption: "Microsoft Clarity Share of Authority widget export (Dec 4 mid-window snapshot at 21.98% / 8,788 citations, 100% non-branded) tracking toward the Dec 8 30-day readout of 23.37% SoA and 9,681 citations (+90.9%).",
        img: "/images/proof-sources/clarity-soa-snapshot.png",
        alt: "Microsoft Clarity Share of Authority widget export showing non-branded citation share",
        pills: ["Dec 8 Full Window: <strong>15.85% → 23.37%</strong>", "Citations: <strong>5,071 → 9,681 (+90.9%)</strong>", "Non-branded: <strong>100%</strong>"],
      },
      {
        label: "Cited Pages Breakdown",
        caption: "Microsoft Clarity My Cited Pages export documenting the honest caveat: /professional-indemnity-insurance/ drives the majority of Copilot citations, making commercial service-page diversification the next priority.",
        img: "/images/proof-sources/clarity-cited-pages.png",
        alt: "Microsoft Clarity My Cited Pages export table",
        pills: ["Top URL share: <strong>88.6% (8,578 / 9,681)</strong>", "Other domains pace: <strong>+18.0% (5.1x slower)</strong>"],
      },
    ],
  },
};

export const WORKFLOWS = {
  viewport: {
    tab: "11-Viewport Visual QA",
    tabSub: "Dream Assurance · Playwright Sweep",
    eyebrow: "RESPONSIVE & CWV QA WORKFLOW",
    client: "Dream Assurance Group",
    scope: "237 UPDATED URLS · 320PX TO 2560PX",
    headline: "Catch overflow, broken touch targets, and layout shift before publish",
    why: "Manual spot-checking in one browser window misses mobile table overflow, header collisions, and CLS regressions across Elementor templates. This Playwright runner sweeps every rebuilt page across 11 viewports and flags defects automatically before human sign-off.",
    windowTitle: "scripts/run-viewport-qa.mjs · 11-viewport sweep",
    footLeft: "ACTUAL SYSTEM",
    footRight: "99 QA bundles · 12 multi-viewport sweeps",
    statLeft: "CWV Score: 73 → 86/100 (+13 pts)",
    statRight: "CLS: 0.085 → 0.013 (-84.7%)",
    steps: [
      { title: "Load target URL matrix", desc: "Launch Chromium against the live or staging commercial page with zero-new-CSS checks enabled." },
      { title: "Sweep 11 device viewports", desc: "Test 320px through 2560px widths for horizontal overflow, clipped cards, and header/footer integrity." },
      { title: "Verify touch targets and tables", desc: "Check 44px minimum tap targets, Hello Elementor link contrast, and table scroll containment." },
      { title: "Export visual QA bundle", desc: "Write viewport-results.json plus full-page screenshots for final human review." },
    ],
    logs: [
      "> node scripts/run-viewport-qa.mjs --url /business-insurance/",
      "> sweeping 11 viewports (320px, 375px, 390px, 414px, 428px, 768px, 1024px, 1280px, 1440px, 1920px, 2560px)...",
      "> overflowX: 0px across all 11 breakpoints · touch targets >= 44px PASS",
      "> saved output/qa/viewport-results.json · ready for human review",
    ],
    stages: [
      { mode: "monitor", px: "2560px", label: "QHD Monitor", img: "/images/vp-shots/monitor.jpg" },
      { mode: "desktop", px: "1440px", label: "PC / Desktop", img: "/images/vp-shots/desktop.jpg" },
      { mode: "tablet", px: "768px", label: "Tablet", img: "/images/vp-shots/tablet.jpg" },
      { mode: "mobile", px: "390px", label: "Mobile", img: "/images/vp-shots/mobile.jpg" },
    ],
  },
  preflight: {
    tab: "Content Preflight",
    tabSub: "Dream Assurance · 7-Gate QA",
    eyebrow: "CONTENT & SCHEMA QA WORKFLOW",
    client: "Dream Assurance Group",
    scope: "36-STATE AGENCY · 7-GATE PREFLIGHT",
    headline: "Block factual drift, schema mismatches, and anchor bloat before upload",
    why: "Scaling commercial insurance pages fast creates silent risks: stale state licensing claims, FAQPage JSON-LD that drifts from visible HTML, or robotic anchor text. This Python gate inspects every draft against 7 deterministic rules before it enters WordPress.",
    windowTitle: "scripts/da_qa_gate.py · restaurant-insurance-2026-12-03",
    footLeft: "ACTUAL SYSTEM",
    footRight: "48 recorded da-qa-gate reports in output/qa/",
    statLeft: "14+ commercial pages rebuilt",
    statRight: "100% verbatim FAQPage parity (7/7)",
    steps: [
      { title: "Audit claims and 36-state licensing", desc: "Verify licensed states, NAP details, and primary non-III source citations." },
      { title: "Check AEO answer-first structure", desc: "Confirm 160-character AI Mode snippets, clean headings, and zero em/en dashes." },
      { title: "Validate JSON-LD schema parity", desc: "Compare FAQPage and BreadcrumbList JSON-LD verbatim against rendered page copy." },
      { title: "Scan anchors and Elementor HTML", desc: "Verify natural internal links, zero cross-column duplicates, and zero-new-CSS markup." },
    ],
    logs: [
      "> python3 scripts/da_qa_gate.py --stage 2 --slug restaurant-insurance",
      "> Gate 1-3: 36-state licensing, CDC/NFPA primary sources, <=160-char openers PASS",
      "> Gate 4-5: FAQPage verbatim parity (7/7, 0 mismatches), 4 JSON-LD graph nodes PASS",
      "> Gate 6-7: anchor naturalness PASS, 0 template/WPCode violations · report saved",
    ],
    gates: [
      {
        num: "01",
        short: "Licensing",
        title: "Gate 1/7 · 36-State Licensing & NAP",
        file: "output/html/restaurant-insurance-2026-12-03.html",
        tag: "0 PROHIBITED CLAIMS",
        body: `<div class="pf-doc"><div class="pf-doc__kicker">VERIFIED AGENCY ENTITY &amp; NAP</div><p>Dream Assurance Group is an independent insurance agency headquartered in <span class="pf-hl">Overland Park, Kansas</span>, comparing coverage options from multiple carriers in <span class="pf-hl">36 states</span>. Call <span class="pf-hl">618-657-7525</span> to review your kitchen equipment schedule and lease limits.</p></div><div class="pf-chips"><span class="pf-chip">36 states verified</span><span class="pf-chip">NAP match PASS</span><span class="pf-chip">0 banned claims</span></div>`,
      },
      {
        num: "02",
        short: "Citations",
        title: "Gate 2/7 · Primary Sources & Non-III Rule",
        file: "output/html/restaurant-insurance-2026-12-03.html",
        tag: "2/2 PRIMARY SOURCES",
        body: `<div class="pf-doc"><div class="pf-doc__kicker">EXTERNAL CITATION MARKUP CHECK</div><p>The <span class="pf-link">Centers for Disease Control and Prevention (CDC)</span> estimates 48M illnesses and 128,000 hospitalizations yearly. Per the <span class="pf-link">National Fire Protection Association (NFPA)</span>, 39% of restaurant fires had UL 300 hood suppression.</p></div><div class="pf-chips"><span class="pf-chip">0 iii.org hits</span><span class="pf-chip">2/2 nofollow noopener</span><span class="pf-chip">0 superscripts</span></div>`,
      },
      {
        num: "03",
        short: "AEO <=160",
        title: "Gate 3/7 · Answer-First & 160-Char AI Snippet",
        file: "output/html/restaurant-insurance-2026-12-03.html",
        tag: "153 / 160 CHARS",
        body: `<div class="pf-doc"><div class="pf-doc__kicker">SV6KPE AI MODE OPENER GATE</div><div class="pf-doc__h2">What Does Restaurant Insurance Cover?</div><p><span class="pf-hl">Restaurant insurance covers four core exposures: foodborne illness claims, commercial kitchen fires, alcohol liability, and sudden equipment failure.</span></p></div><div class="pf-chips"><span class="pf-chip">All openers &lt;= 160 chars</span><span class="pf-chip">H2=7 clean</span><span class="pf-chip">0 em/en dashes</span></div>`,
      },
      {
        num: "04",
        short: "FAQ JSON",
        title: "Gate 4/7 · Verbatim FAQPage JSON-LD Parity",
        file: "html + schema/restaurant-insurance-2026-12-03.json",
        tag: "7/7 EXACT MATCH",
        body: `<div class="pf-split"><div class="pf-doc"><div class="pf-doc__kicker">VISIBLE HTML &lt;DETAILS&gt;</div><div class="pf-doc__h2" style="font-size:11px;">Do I Need Liquor Liability Insurance if I Only Serve Beer and Wine?</div><p style="font-size:10.5px;"><span class="pf-hl">Yes, Liquor Liability insurance applies to any commercial alcohol service, including beer, wine, and spirits.</span></p></div><div class="pf-code"><span class="k">"@type"</span>: <span class="s">"Question"</span>,
<span class="k">"name"</span>: <span class="s">"Do I Need Liquor Liability Insurance if I Only Serve Beer and Wine?"</span>,
<span class="k">"acceptedAnswer"</span>: {
  <span class="k">"text"</span>: <span class="s">"Yes, Liquor Liability insurance applies to any commercial alcohol service..."</span>
}</div></div><div class="pf-chips"><span class="pf-chip">100% verbatim parity</span><span class="pf-chip">0 mismatches across 7 FAQs</span></div>`,
      },
      {
        num: "05",
        short: "Schema",
        title: "Gate 5/7 · BreadcrumbList & Graph Validation",
        file: "output/schema/restaurant-insurance-2026-12-03.json",
        tag: "4 GRAPH NODES PASS",
        body: `<div class="pf-code"><span class="k">"@type"</span>: <span class="s">"BreadcrumbList"</span>,
<span class="k">"itemListElement"</span>: [
  { <span class="k">"position"</span>: <span class="t">1</span>, <span class="k">"name"</span>: <span class="s">"Home"</span> },
  { <span class="k">"position"</span>: <span class="t">2</span>, <span class="k">"name"</span>: <span class="s">"Business Insurance"</span> },
  { <span class="k">"position"</span>: <span class="t">3</span>, <span class="k">"name"</span>: <span class="s">"Insurance by Industry"</span> },
  { <span class="k">"position"</span>: <span class="t">4</span>, <span class="k">"name"</span>: <span class="s">"Restaurant Insurance"</span> }
]</div><div class="pf-chips"><span class="pf-chip">json.loads() PASS</span><span class="pf-chip">Industry parent valid</span><span class="pf-chip">areaServed omitted</span></div>`,
      },
      {
        num: "06",
        short: "Anchors",
        title: "Gate 6/7 · Anchor Naturalness & Redundancy",
        file: "output/html/restaurant-insurance-2026-12-03.html",
        tag: "0 DUPES / BLOAT",
        body: `<div class="pf-doc"><div class="pf-doc__kicker">INTERNAL LINK PROSE AUDIT</div><p>Standard CGL excludes alcohol-service claims for licensed venues, requiring separate <span class="pf-link">liquor liability insurance</span>. Personal auto policies exclude food delivery, requiring <span class="pf-link">commercial auto insurance</span> or HNOA.</p></div><div class="pf-chips"><span class="pf-chip">anchor=PASS</span><span class="pf-chip">redundancy=PASS</span><span class="pf-chip">0 cross-column dupes</span></div>`,
      },
      {
        num: "07",
        short: "CMS HTML",
        title: "Gate 7/7 · Zero-New-CSS Elementor Compliance",
        file: "output/html/restaurant-insurance-2026-12-03.html",
        tag: "WP-READY PASS",
        body: `<div class="pf-code">&lt;<span class="k">div</span> <span class="t">class</span>=<span class="s">"dag-table-container"</span>&gt;
  &lt;<span class="k">table</span> <span class="t">class</span>=<span class="s">"dag-comparison-table"</span>
    <span class="t">aria-label</span>=<span class="s">"Restaurant BOP vs. CPP"</span>&gt;
    &lt;<span class="k">thead</span>&gt;...&lt;/<span class="k">thead</span>&gt;
  &lt;/<span class="k">table</span>&gt;
&lt;/<span class="k">div</span>&gt;</div><div class="pf-chips"><span class="pf-chip">&lt;style&gt; tags: 0</span><span class="pf-chip">WPCode safe</span><span class="pf-chip">Ready for WordPress</span></div>`,
      },
    ],
  },
};
