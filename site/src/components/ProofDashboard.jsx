"use client";

import { useEffect, useRef } from "react";
import { DASHBOARD_DATA } from "../data/dashboard";
import { renderTrendChart } from "../lib/charts";

export default function ProofDashboard() {
  const trendChart = useRef(null);

  useEffect(() => {
    if (trendChart.current) {
      renderTrendChart(trendChart.current, {
        label: "Dream Assurance AI Overview keyword coverage, July 2025 to March 2026",
        series: DASHBOARD_DATA.dreamAssurance.aiOverviewSeries,
        valueLabel: "AI Overview keywords",
        annotations: [
          { date: "2025-10", label: "OPTIMIZATION" },
          { date: "2025-11", label: "MIGRATION" },
        ],
      });
    }
  }, []);

  return (
    <section className="proof" id="proof" aria-labelledby="proof-title">
      <div className="container container--full">
        <div className="proof__header reveal">
          <div>
            <span className="eyebrow">Results</span>
            <h2 className="proof__title" id="proof-title">Proof, not promises</h2>
            <p className="proof__subtitle">Results from the Dream Assurance search and GEO program, with exact dates and data sources.</p>
          </div>
          <a className="proof__link" href="/work/">Case study →</a>
        </div>

        <div className="proof__ribbon reveal-group" aria-label="Portfolio results scope">
          <div className="ribbon-item">
            <div className="ribbon-value" data-count="685">685</div>
            <div className="ribbon-label">Dream Assurance queries mapped for AI Overviews - February 2026 Post-Project Analysis</div>
          </div>
          <div className="ribbon-item">
            <div className="ribbon-value" data-count="291">291</div>
            <div className="ribbon-label">Dream Assurance pages in scope · 2025 migration and rebuild</div>
          </div>
          <div className="ribbon-item">
            <div className="ribbon-value" data-count="6" data-suffix="+">6+</div>
            <div className="ribbon-label">Years in SEO · agency and in-house</div>
          </div>
        </div>

        <div className="bento bento--duo">
          <article className="card reveal" aria-labelledby="card-local">
            <div className="card__head">
              <div>
                <h3 className="card__title" id="card-local"><span className="card__icon" aria-hidden="true">◠</span>Organic growth</h3>
                <p className="card__subtitle">Dream Assurance · GSC, Dec 2025 - Feb 2026 vs Sep-Nov 2025</p>
              </div>
              <span className="card__top-metric">+104.8%</span>
            </div>
            <div className="metric-big"><span data-count="104.8" data-decimals="1" data-prefix="+" data-suffix="%">+104.8%</span></div>
            <p className="metric-caption">Impressions, Dec 2025 - Feb 2026 vs the previous quarter</p>
            <div className="submetrics">
              <div><div className="submetric-value">+63.0%</div><div className="submetric-label">Clicks</div></div>
              <div><div className="submetric-value">324 → 528</div><div className="submetric-label">Quarterly clicks</div></div>
              <div><div className="submetric-value">239,084</div><div className="submetric-label">Impressions, Dec 2025 - Feb 2026</div></div>
            </div>
          </article>

          <article className="card reveal" aria-labelledby="card-coverage">
            <div className="card__head">
              <div>
                <h3 className="card__title" id="card-coverage"><span className="card__icon" aria-hidden="true">◔</span>AI Overview coverage</h3>
                <p className="card__subtitle">Dream Assurance · Semrush, February 2026 snapshot</p>
              </div>
              <span className="card__top-metric">81.9%</span>
            </div>
            <div className="metric-big metric-big--range">561 / 685</div>
            <p className="metric-caption">Tracked queries that triggered AI Overviews</p>
            <div className="submetrics">
              <div><div className="submetric-value">107</div><div className="submetric-label">Top-10 rankings with AI Overviews</div></div>
              <div><div className="submetric-value">685</div><div className="submetric-label">Tracked queries, February 2026</div></div>
            </div>
          </article>

          <article className="card card--wide reveal" aria-labelledby="card-trend">
            <div>
              <div className="card__head">
                <div>
                  <h3 className="card__title" id="card-trend"><span className="card__icon" aria-hidden="true">⌁</span>AI Overview trend</h3>
                  <p className="card__subtitle">Dream Assurance · Semrush SERP Features Trend, Jul 2025 - Mar 2026</p>
                </div>
                <span className="card__top-metric">4 → 65</span>
              </div>
              <div className="metric-big"><span data-count="65">65</span></div>
              <p className="metric-caption">AI Overview keywords in March 2026, up from 4 in July 2025 and 21 in December 2025</p>
              <div className="submetrics">
                <div><div className="submetric-value">+63.0%</div><div className="submetric-label">Clicks, Dec 2025 - Feb 2026</div></div>
                <div><div className="submetric-value">78.3K</div><div className="submetric-label">Post-migration AI impressions, May-Nov 2026</div></div>
                <div><div className="submetric-value">11 → 194</div><div className="submetric-label">People also ask</div></div>
              </div>
            </div>
            <div ref={trendChart}></div>
            <p className="chart-summary">AI Overview keyword coverage by month, July 2025 to March 2026. Optimization ran in October 2025; the site migration followed in November 2025.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
