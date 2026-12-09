export const metadata = {
  title: "Landing pages moved",
  description: "The landing page gallery now lives at /landing-pages/.",
  robots: { index: false, follow: false, nocache: true },
};

export default function LegacyLandingPages() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "window.location.replace('/landing-pages/');" }} />
      <section className="work-hero">
        <div className="container">
          <span className="eyebrow">Landing pages</span>
          <h1 className="case-title">This gallery moved</h1>
          <p className="case-lede">The landing page builds now live at a shorter URL.</p>
          <div className="hero__ctas" style={{ marginTop: "28px", justifyContent: "flex-start" }}>
            <a className="btn btn--dark" href="/landing-pages/">Open the landing page gallery</a>
            <a className="btn btn--light" href="/work/">Case studies</a>
          </div>
        </div>
      </section>
    </>
  );
}
