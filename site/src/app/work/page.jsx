import CaseAccordion from "../../components/CaseAccordion";

const WORK_DESCRIPTION = "An in-depth Dream Assurance case study covering a 2025 site migration, answer-first content, JSON-LD schema, and AI visibility measurement.";

export const metadata = {
  title: "Case study",
  description: WORK_DESCRIPTION,
  openGraph: {
    title: "Dream Assurance case study",
    description: WORK_DESCRIPTION,
    type: "website",
    siteName: "Reymart Sarigumba",
  },
  twitter: { card: "summary", title: "Dream Assurance case study", description: WORK_DESCRIPTION },
};

export default function WorkIndex() {
  return (
    <>
      <section className="work-hero">
        <div className="container">
          <span className="eyebrow">Case study</span>
          <h1 className="case-title">Dream Assurance, rebuilt for search</h1>
          <p className="case-lede">
            An in-house engagement covering site migration, redirects, answer-first content, JSON-LD schema, and
            AI visibility measurement, told with dated, source-labeled results.
          </p>
        </div>
      </section>

      <div className="container container--full work-index__body">
        <CaseAccordion />
      </div>

      <div className="container case-nav">
        <a className="case-nav__link" href="/">
          <span className="case-nav__label">← Home</span>
          <span className="case-nav__sub">Back to start</span>
        </a>
        <a className="case-nav__link" href="/method/">
          <span className="case-nav__label">My method →</span>
          <span className="case-nav__sub">How I approach the work</span>
        </a>
      </div>
    </>
  );
}
