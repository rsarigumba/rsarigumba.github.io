const STEPS = [
  {
    label: "Preflight",
    metric: "4 → 82",
    unit: "page types → QA artifacts",
    desc: "Generates page previews, checks CTAs and related-query blocks, and tests responsive layouts at 390px, 1440px, and 3840px.",
  },
  {
    label: "Viewports",
    metric: "3",
    unit: "screen widths checked",
    desc: "Every preview renders at mobile, desktop, and ultra-wide widths so heading wraps, CTAs, and related blocks get reviewed before handoff.",
  },
  {
    label: "Site",
    metric: "291",
    unit: "pages in scope",
    desc: "Runs against the live insurance site's templates, related queries, and phone CTAs so every preview matches production.",
  },
];

export default function AboutAutomationStrip() {
  return (
    <section className="about-auto" aria-labelledby="about-auto-title">
      <div className="about-auto__copy reveal">
        <span className="eyebrow">Workflows &amp; automation</span>
        <h2 className="about-auto__title" id="about-auto-title">
          Automate the repeatable work, keep the strategy human
        </h2>
        <p className="about-auto__lede">
          I build Python and JavaScript workflows so every Dream Assurance page clears preflight before it hits the CMS.
          Scripts handle the repetitive checks so I can focus on fact-checking claims, editing for brand voice, and
          reviewing pages before they go live.
        </p>
        <a className="about-auto__cta" href="/#automation" data-automation-cta="about_strip">
          See how the workflow runs <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="about-auto__rail reveal-group" role="list" aria-label="Dream Assurance automation evidence">
        {STEPS.map((step) => (
          <div className="about-auto__step" role="listitem" key={step.label}>
            <span className="about-auto__client">Dream Assurance</span>
            <span className="about-auto__label">{step.label}</span>
            <strong className="about-auto__metric">{step.metric}</strong>
            <span className="about-auto__unit">{step.unit}</span>
            <p className="about-auto__desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
