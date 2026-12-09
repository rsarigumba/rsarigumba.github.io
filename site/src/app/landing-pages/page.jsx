import LandingGallery from "../../components/LandingGallery";
import { LANDING_PAGES } from "../../data/landingPages";

const GALLERY_DESCRIPTION = "Four responsive Dream Assurance page builds: an agency trust page, a resource template, a commercial hub, and a long-form coverage guide.";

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
  const count = String(LANDING_PAGES.length).padStart(2, "0");
  const clients = String(new Set(LANDING_PAGES.map((page) => page.client)).size).padStart(2, "0");

  return (
    <div className="lp-index">
      <section className="lp-hero">
        <div className="container">
          <div className="lp-hero__top">
            <span className="eyebrow">Landing page gallery</span>
            <span className="lp-hero__count">
              {count} builds <span aria-hidden="true">/</span> {clients} client
            </span>
          </div>
          <h1 className="lp-hero__title">
            Landing pages, <em>from brief to build</em>
          </h1>
          <p className="lp-hero__lede">
            I wrote, designed, and built these responsive Dream Assurance pages. Each build started with the audience,
            their search intent, and the exact action the page needed to drive. Open any project to see how SEO intent
            and CRO shaped the layout.
          </p>
          <div className="lp-hero__meta" aria-label="Page types in this gallery">
            <span>Trust pages</span>
            <span>Resource templates</span>
            <span>Commercial hubs</span>
            <span>Long-form guides</span>
          </div>
        </div>
      </section>

      <div className="container">
        <LandingGallery />
        <p className="lp-disclaimer">Screenshots are captured from the live Dream Assurance pages.</p>
      </div>

      <div className="container case-nav">
        <a className="case-nav__link" href="/work/">
          <span className="case-nav__label">← Case studies</span>
          <span className="case-nav__sub">SEO programs and results</span>
        </a>
        <a className="case-nav__link" href="/method/">
          <span className="case-nav__label">My method →</span>
          <span className="case-nav__sub">How I approach the work</span>
        </a>
      </div>
    </div>
  );
}
