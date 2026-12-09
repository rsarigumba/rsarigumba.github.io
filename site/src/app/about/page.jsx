import StackGrid from "../../components/StackGrid";
import AboutAutomationStrip from "../../components/AboutAutomationStrip";

const ABOUT_DESCRIPTION = "Background and ways of working: 6+ years in SEO and digital content, with a Dream Assurance case study, page builds, and practical SEO, AEO, and GEO workflows.";

export const metadata = {
  title: "About",
  description: ABOUT_DESCRIPTION,
  openGraph: {
    title: "About Reymart Sarigumba",
    description: ABOUT_DESCRIPTION,
    type: "website",
    siteName: "Reymart Sarigumba",
  },
  twitter: { card: "summary", title: "About Reymart Sarigumba", description: ABOUT_DESCRIPTION },
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__content">
            <span className="eyebrow">About</span>
            <h1 className="case-title">SEO and GEO, tied to business outcomes</h1>
            <p className="case-lede">
              I'm an SEO (GEO) specialist with 6+ years in SEO (9+ years in search and digital content). I focus on
              answer-first content, technical SEO, local search, and reporting that ties organic visibility to calls,
              leads, and pipeline.
            </p>
            <div className="hero__ctas" style={{ marginTop: "28px", justifyContent: "flex-start" }}>
              <a className="btn btn--dark" href="/work/dream-assurance/">Read the case study <span className="arrow" aria-hidden="true">→</span></a>
              <a className="btn btn--light" href="#contact">Contact</a>
            </div>
          </div>
          <div className="about-hero__photo">
            <img src="/images/reymart.jpg" alt="Reymart Sarigumba" />
            <span>Reymart Sarigumba · SEO (GEO)</span>
          </div>
        </div>
      </section>

      <div className="container">
        <AboutAutomationStrip />

        <h2 className="work-group-label">Tools</h2>
        <p className="win-card__desc" style={{ marginBottom: "18px" }}>The same stack I use across the case study. Tap a card to see how I use each one.</p>
        <StackGrid />

        <h2 className="work-group-label" id="contact">Contact</h2>
        <div className="win-grid">
          <div className="win-card">
            <div className="win-card__client">Email</div>
            <div className="win-card__desc" style={{ marginTop: "12px" }}>
              <a href="mailto:reymartjan.sarigumba@gmail.com">reymartjan.sarigumba@gmail.com</a>
            </div>
          </div>
          <div className="win-card">
            <div className="win-card__client">LinkedIn</div>
            <div className="win-card__desc" style={{ marginTop: "12px" }}>
              <a href="https://www.linkedin.com/in/reymartjsarigumba" rel="noreferrer">linkedin.com/in/reymartjsarigumba</a>
            </div>
          </div>
          <div className="win-card">
            <div className="win-card__client">GitHub</div>
            <div className="win-card__desc" style={{ marginTop: "12px" }}>
              <a href="https://github.com/rsarigumba" rel="noreferrer">github.com/rsarigumba</a>
            </div>
          </div>
        </div>
      </div>

      <div className="container case-nav">
        <a className="case-nav__link" href="/method/">
          <span className="case-nav__label">← Method</span>
          <span className="case-nav__sub">How I approach the work</span>
        </a>
        <a className="case-nav__link" href="/work/">
          <span className="case-nav__label">Case study →</span>
          <span className="case-nav__sub">Dream Assurance, rebuilt for search</span>
        </a>
      </div>
    </>
  );
}
