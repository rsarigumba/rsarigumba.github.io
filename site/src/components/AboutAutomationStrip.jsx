const STEPS = [
  {
    label: "Preflight",
    metric: "7/7",
    unit: "gates passed per page",
    desc: "Checks licensing claims, 160-character answer openers, verbatim FAQPage JSON-LD, anchor naturalness, and zero-new-CSS Elementor markup.",
  },
  {
    label: "Viewports",
    metric: "11",
    unit: "screen widths swept",
    desc: "Playwright sweeps 320px to 2560px for overflow, touch targets, header collisions, and CLS regressions before human sign-off.",
  },
  {
    label: "Site",
    metric: "237",
    unit: "URLs updated since Nov 1",
    desc: "Runs against the live commercial pages of a 36-state insurance agency, from industry hubs to high-intent service pages.",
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
          I built Python and Playwright workflows so every Dream Assurance page cleared preflight and viewport QA before
          it hit the CMS. Scripts handled the repetitive checks so I could focus on verifying sources, prioritizing
          fixes, and reviewing pages before they went live.
        </p>
        <a className="about-auto__cta" href="/#workflows" data-automation-cta="about_strip">
          See how the workflows run <span aria-hidden="true">→</span>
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
