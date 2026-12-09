import CaseAccordion from "../../components/CaseAccordion";

const WORK_DESCRIPTION = "An in-depth Dream Assurance case study covering a 2025 site migration, answer-first content, JSON-LD schema, and AI visibility measurement, plus earlier SEO and content roles.";

const EARLIER_ROLES = [
  {
    role: "SEO & SGE Specialist",
    company: "First Page",
    period: "2022 - 2023",
    detail: "Ran technical SEO audits, keyword research, content optimization, schema markup, and SERP-feature updates for client sites across APAC.",
  },
  {
    role: "SEO Specialist / Media Buyer",
    company: "INITIA Group",
    period: "2020 - 2022",
    detail: "Managed local, on-page, and off-page SEO alongside paid media campaigns for ecommerce and local service brands.",
  },
  {
    role: "Content Strategist / Senior SEO Content Writer",
    company: "iPrice Group",
    period: "2017 - 2020",
    detail: "Wrote and optimized short- and long-form SEO content across product landing pages and editorial blogs.",
  },
];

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

        <h2 className="work-group-label">Earlier roles</h2>
        <p className="work-group-note">SEO and content roles before Dream Assurance, across agency and in-house teams in APAC.</p>
        <div className="win-grid">
          {EARLIER_ROLES.map((item) => (
            <div className="win-card" key={item.company}>
              <div className="win-card__client">{item.role}</div>
              <div className="win-card__meta" style={{ marginTop: "8px" }}>{item.company} · {item.period}</div>
              <div className="win-card__desc" style={{ marginTop: "12px" }}>{item.detail}</div>
            </div>
          ))}
        </div>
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
