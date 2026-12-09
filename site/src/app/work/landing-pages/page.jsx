const GALLERY_DESCRIPTION = "Dream Assurance page builds are on the way. For now, explore the case study and the method behind the work.";

export const metadata = {
  title: "Landing page builds",
  description: GALLERY_DESCRIPTION,
  openGraph: {
    title: "Landing page builds",
    description: GALLERY_DESCRIPTION,
    type: "website",
    siteName: "Reymart Sarigumba",
  },
  twitter: { card: "summary", title: "Landing page builds", description: GALLERY_DESCRIPTION },
  robots: { index: false, follow: false, nocache: true },
};

export default function LandingPagesIndex() {
  return (
    <div className="lp-index">
      <section className="lp-hero">
        <div className="container">
          <div className="lp-hero__top">
            <span className="eyebrow">Page builds</span>
            <span className="lp-hero__count">Coming soon</span>
          </div>
          <h1 className="lp-hero__title">
            Page builds, <em>brief to launch</em>
          </h1>
          <p className="lp-hero__lede">
            Dream Assurance page builds will live here soon: responsive service pages and landing pages, written and
            built end to end, with the SEO decisions documented alongside each one.
          </p>
          <div className="lp-hero__meta" aria-label="What will be included">
            <span>Service pages</span>
            <span>Responsive layout</span>
            <span>On-page SEO</span>
            <span>CMS handoff</span>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="win-card" style={{ textAlign: "center", padding: "48px 24px" }}>
          <div className="win-card__client">Builds in progress</div>
          <div className="win-card__desc" style={{ marginTop: "10px", maxWidth: "52ch", marginInline: "auto" }}>
            The first Dream Assurance builds are being prepared. In the meantime, the case study shows the migration and
            content systems these pages will plug into.
          </div>
          <div style={{ marginTop: "22px" }}>
            <a className="btn btn--dark" href="/work/dream-assurance/">
              Read the case study <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container case-nav">
        <a className="case-nav__link" href="/work/">
          <span className="case-nav__label">← Case study</span>
          <span className="case-nav__sub">Dream Assurance, rebuilt for search</span>
        </a>
        <a className="case-nav__link" href="/method/">
          <span className="case-nav__label">My method →</span>
          <span className="case-nav__sub">How I approach the work</span>
        </a>
      </div>
    </div>
  );
}
