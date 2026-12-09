"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROOF_SOURCES } from "../data/dashboard";

const STEMS = [
  { height: 96, base: 55, delta: "+74.5%", val: "96", name: "Ranked", amber: false },
  { height: 61, base: 25, delta: "2.4x", val: "61", name: "Top 20", amber: false },
  { height: 46, base: 20, delta: "2.3x", val: "46", name: "Top 10", amber: false },
  { height: 41, base: 9, delta: "4.6x", val: "41", name: "Top 3", amber: false },
  { height: 40, base: 7, delta: "5.7x", val: "40", name: "AIO", amber: true },
];

function formatNumber(value, decimals) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function CountUp({ target, decimals = 0, delay = 0, playKey, reduced }) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    setValue(0);
    let frame;
    let start = null;
    const duration = 2000;
    const tick = (now) => {
      if (start === null) start = now + delay;
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, delay, playKey, reduced]);
  return <>{formatNumber(value, decimals)}</>;
}

function Icon({ children }) {
  return (
    <span className="card__icon" aria-hidden="true">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        {children}
      </svg>
    </span>
  );
}

export default function ProofDashboard() {
  const [runId, setRunId] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [aiBar, setAiBar] = useState(false);
  const [stems, setStems] = useState(false);
  const [soa, setSoa] = useState(false);
  const [barsReady, setBarsReady] = useState(0);
  const [modal, setModal] = useState(null);
  const timers = useRef([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current = [];
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    clearTimers();
    setAiBar(false);
    setStems(false);
    setSoa(false);
    setBarsReady(0);
    if (reduced) {
      setAiBar(true);
      setStems(true);
      setSoa(true);
      setBarsReady(4);
      return clearTimers;
    }
    timers.current.push(setTimeout(() => setAiBar(true), 320));
    timers.current.push(setTimeout(() => setStems(true), 300));
    timers.current.push(setTimeout(() => setSoa(true), 260));
    for (let index = 0; index < 4; index += 1) {
      timers.current.push(setTimeout(() => setBarsReady(index + 1), 2250 + index * 140));
    }
    return clearTimers;
  }, [runId, reduced, clearTimers]);

  useEffect(() => {
    if (!modal) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modal]);

  const source = modal ? PROOF_SOURCES[modal.key] : null;
  const tab = source ? source.tabs[modal.tab] : null;
  const verifyClass = (index) => `proof-verify-bar${barsReady > index ? " is-ready" : ""}`;

  return (
    <section className="proof" id="proof" aria-labelledby="proof-title">
      <div className="container">
        <span className="eyebrow">Results</span>

        <div className="proof__head">
          <div>
            <h2 className="proof__title" id="proof-title">Proof, not promises</h2>
            <p className="proof__sub">Selected results from client SEO and GEO programs, with exact dates, primary data sources, and transparent caveats.</p>
          </div>
          <div className="proof__actions">
            <button type="button" className="proof__replay" onClick={() => setRunId((value) => value + 1)}>Replay proof animations</button>
            <a className="proof__all-link" href="/work/">All case studies →</a>
          </div>
        </div>

        <div className="proof__ribbon">
          <div className="ribbon-stat">
            <div className="ribbon-stat__num"><CountUp target={1033} playKey={runId} delay={220} reduced={reduced} /></div>
            <div className="ribbon-stat__label">Dream Assurance US Page-1 queries (up from 341 in 30 days, +202.9% RRF breadth)</div>
          </div>
          <div className="ribbon-stat">
            <div className="ribbon-stat__num">237</div>
            <div className="ribbon-stat__label">Commercial, trust, and blog URLs updated since Nov 1, 2026</div>
          </div>
          <div className="ribbon-stat">
            <div className="ribbon-stat__num">6+</div>
            <div className="ribbon-stat__label">Years in SEO, GEO, and technical execution across agency and in-house teams</div>
          </div>
        </div>

        <div className="bento">
          <article className="bento-card">
            <div>
              <div className="card__top">
                <div className="card__title-group">
                  <Icon><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" /></Icon>
                  <h3 className="card__title">Google AI feature visibility</h3>
                </div>
                <span className="card__badge">+274.5% MoM</span>
              </div>
              <div className="card__source">Dream Assurance · GSC US Generative AI Features · Nov 4 to Dec 3, 2026</div>

              <div className="card__hero-metric">
                8,462 → <CountUp target={31690} playKey={runId} delay={310} reduced={reduced} />
              </div>
              <div className="card__hero-label">US Generative AI impressions (3.74x prior 30 days)</div>

              <div className="ai-bar-wrap">
                <div className="ai-bar-row">
                  <span>US AI Clicks</span>
                  <strong>34 → 90 (+164.7%)</strong>
                </div>
                <div className="ai-bar-track">
                  <div className={`ai-bar-fill${aiBar ? " is-animated" : ""}`} />
                </div>
                <div className="ai-bar-meta">
                  <span>Oct 5 to Nov 3: 34</span>
                  <span>Nov 4 to Dec 3: 90</span>
                </div>
              </div>
            </div>

            <div>
              <div className="card__substats">
                <div>
                  <div className="substat__val">1 → 8 (+700%)</div>
                  <div className="substat__lbl">Semrush US LLM mentions (4 AIO, 4 AI Mode)</div>
                </div>
                <div>
                  <div className="substat__val">39% share</div>
                  <div className="substat__lbl">Global AI click share (Dec 1 to 7, 42 clicks)</div>
                </div>
              </div>
              <div className={verifyClass(0)}>
                <span className="proof-verify-meta"><i className="proof-verify-dot" />GSC + Semrush exports</span>
                <button type="button" className="proof-verify-btn" onClick={() => setModal({ key: "ai", tab: 0 })}>Verify source <span className="proof-verify-arrow">↗</span></button>
              </div>
            </div>
          </article>

          <article className="bento-card">
            <div>
              <div className="card__top">
                <div className="card__title-group">
                  <Icon><path d="M4 20h16M7 16V9m5 7V5m5 11v-5" /></Icon>
                  <h3 className="card__title">Tracked ranking tiers</h3>
                </div>
                <span className="card__badge">15.28% Vis</span>
              </div>
              <div className="card__source">Dream Assurance · Semrush Position Tracking (275 KWs) · Nov 4 to Dec 9, 2026</div>

              <div className={`stem-chart${stems ? " is-animated" : ""}`}>
                {STEMS.map((stem, index) => (
                  <div className={`stem-col${stems ? " is-animated" : ""}`} key={stem.name}>
                    <div className="stem-delta" style={{ transitionDelay: `${index * 240 + 350}ms` }}>{stem.delta}</div>
                    <div className="stem-track">
                      <span className="stem-base-tick" style={{ bottom: `${stem.base}%` }} />
                      <span className="stem-line" style={{ height: stems ? `${stem.height}%` : "0%", transitionDelay: `${index * 240}ms` }} />
                      <span className={`stem-dot${stem.amber ? " stem-dot--amber" : ""}`} style={{ bottom: stems ? `${stem.height}%` : "0%", transitionDelay: `${index * 240}ms` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="stem-labels">
                {STEMS.map((stem) => (
                  <div key={stem.name}><div className="stem-val">{stem.val}</div><div className="stem-name">{stem.name}</div></div>
                ))}
              </div>
            </div>

            <div>
              <div className="card__footnote">
                Visibility +389.9% in 30 days (7.3x nearest competitor bvia.com) · Site Health 88% (-6 errors)
              </div>
              <div className={verifyClass(1)}>
                <span className="proof-verify-meta"><i className="proof-verify-dot" />Semrush Dec 9 export</span>
                <button type="button" className="proof-verify-btn" onClick={() => setModal({ key: "rankings", tab: 0 })}>Verify source <span className="proof-verify-arrow">↗</span></button>
              </div>
            </div>
          </article>

          <article className="bento-card">
            <div>
              <div className="card__top">
                <div className="card__title-group">
                  <Icon><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></Icon>
                  <h3 className="card__title">Organic growth and UX</h3>
                </div>
                <span className="card__badge">+53.8% YoY</span>
              </div>
              <div className="card__source">Dream Assurance · GSC US + GA4 + Clarity · Nov 4 to Dec 9, 2026</div>

              <div className="card__hero-metric card__hero-metric--xl">
                +<CountUp target={228} playKey={runId} delay={400} reduced={reduced} />%
              </div>
              <div className="card__hero-label">US impressions YoY (167,317 total, 3.28x YoY)</div>

              <div className="cwv-strip">
                <span className="cwv-pill">CWV <strong>86/100</strong> (+13)</span>
                <span className="cwv-pill">CLS <strong>0.013</strong> (-84.7%)</span>
                <span className="cwv-pill">JS Errors <strong>0</strong></span>
              </div>
            </div>

            <div>
              <div className="card__substats card__substats--3">
                <div>
                  <div className="substat__val">156 → 240</div>
                  <div className="substat__lbl">US Clicks (+34.1% MoM)</div>
                </div>
                <div>
                  <div className="substat__val">657</div>
                  <div className="substat__lbl">GA4 Organic (+41.3% YoY)</div>
                </div>
                <div>
                  <div className="substat__val">452 → 765</div>
                  <div className="substat__lbl">Clarity US Human (+69.2%)</div>
                </div>
              </div>
              <div className={verifyClass(2)}>
                <span className="proof-verify-meta"><i className="proof-verify-dot" />Clarity CWV + GSC US</span>
                <button type="button" className="proof-verify-btn" onClick={() => setModal({ key: "organic", tab: 0 })}>Verify source <span className="proof-verify-arrow">↗</span></button>
              </div>
            </div>
          </article>

          <article className="bento-card bento-card--wide">
            <div>
              <div className="card__top">
                <div className="card__title-group">
                  <Icon><circle cx="12" cy="12" r="9" /><path d="M8 12l2.5 2.5L16 9" /></Icon>
                  <h3 className="card__title">Microsoft Copilot Share of Authority</h3>
                </div>
                <span className="card__badge">+90.9% citations</span>
              </div>
              <div className="card__source">Dream Assurance · Microsoft Clarity AI Visibility · Nov 9 to Dec 8 vs. Oct 10 to Nov 8, 2026</div>

              <div className="card__hero-metric">
                15.85% → <CountUp target={23.37} decimals={2} playKey={runId} delay={490} reduced={reduced} />%
              </div>
              <div className="card__hero-label">Share of Authority (+7.52 percentage points across Copilot and partners)</div>

              <div className="wide-left__pills">
                <span className="wide-pill">Citations: <strong>5,071 → 9,681</strong></span>
                <span className="wide-pill">Other domains: <strong>+18.0%</strong> (5.1x slower)</span>
                <span className="wide-pill">AI referrals: <strong>8 → 7</strong> sessions</span>
              </div>

              <p className="wide-caveat">
                Caveat: 88.6% of Copilot citations (8,578 / 9,681) concentrate on /professional-indemnity-insurance/ after editorial updates by Kevin Morrissy, so diversifying citations across commercial service pages is the next priority.
              </p>
              <div className={verifyClass(3)}>
                <span className="proof-verify-meta"><i className="proof-verify-dot" />Clarity AI Visibility exports</span>
                <button type="button" className="proof-verify-btn" onClick={() => setModal({ key: "copilot", tab: 0 })}>Verify source <span className="proof-verify-arrow">↗</span></button>
              </div>
            </div>

            <div className="soa-panel">
              <div className="soa-panel__head">
                <span className="soa-panel__title">Weekly Share of Authority Trendline (Nov 2 to Dec 7, 2026)</span>
                <div className="soa-panel__legend">
                  <span><i className="legend-dot" style={{ background: "var(--violet)" }} />Dream Assurance SoA</span>
                  <span><i className="legend-dot" style={{ background: "var(--amber)" }} />Peak (~31.4%)</span>
                </div>
              </div>

              <svg className="soa-svg" viewBox="0 0 540 190" role="img" aria-label="Share of Authority weekly trendline from 14.54 percent on November 2 to 21.58 percent on December 7 with a peak near 31.4 percent on November 23">
                <defs>
                  <linearGradient id="soaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
                  <line x1="42" y1="22" x2="520" y2="22" />
                  <line x1="42" y1="62" x2="520" y2="62" />
                  <line x1="42" y1="102" x2="520" y2="102" />
                  <line x1="42" y1="142" x2="520" y2="142" />
                </g>
                <g fill="#9398a3" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                  <text x="6" y="26">32%</text>
                  <text x="6" y="66">24%</text>
                  <text x="6" y="106">16%</text>
                  <text x="6" y="146">8%</text>
                </g>
                <path className={`soa-area${soa ? " is-animated" : ""}`} d="M 56 109 L 146 104 L 236 35 L 326 25 L 416 49 L 506 74 L 506 154 L 56 154 Z" fill="url(#soaGrad)" />
                <path className={`soa-path${soa ? " is-animated" : ""}`} d="M 56 109 L 146 104 L 236 35 L 326 25 L 416 49 L 506 74" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <g className={`soa-node${soa ? " is-animated" : ""}`}>
                  <circle cx="56" cy="109" r="4.5" fill="#121418" stroke="#a78bfa" strokeWidth="2.5" />
                  <text x="56" y="128" textAnchor="middle" fill="#c6bfae" fontFamily="JetBrains Mono, monospace" fontSize="10">14.5%</text>
                  <circle cx="146" cy="104" r="4.5" fill="#121418" stroke="#a78bfa" strokeWidth="2.5" />
                  <circle cx="236" cy="35" r="4.5" fill="#121418" stroke="#a78bfa" strokeWidth="2.5" />
                  <circle cx="326" cy="25" r="6" fill="#e5a93c" stroke="#121418" strokeWidth="2" />
                  <text x="326" y="14" textAnchor="middle" fill="#e5a93c" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">~31.4% peak</text>
                  <circle cx="416" cy="49" r="4.5" fill="#121418" stroke="#a78bfa" strokeWidth="2.5" />
                  <circle cx="506" cy="74" r="5" fill="#46c98e" stroke="#121418" strokeWidth="2" />
                  <text x="498" y="61" textAnchor="end" fill="#46c98e" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">21.58%</text>
                </g>
                <g fill="#9398a3" fontFamily="JetBrains Mono, monospace" fontSize="10.5" textAnchor="middle">
                  <text x="56" y="174">Nov 2</text>
                  <text x="146" y="174">Nov 9</text>
                  <text x="236" y="174">Nov 16</text>
                  <text x="326" y="174">Nov 23</text>
                  <text x="416" y="174">Nov 30</text>
                  <text x="506" y="174">Dec 7</text>
                </g>
              </svg>
            </div>
          </article>
        </div>
      </div>

      {modal && source && tab ? (
        <div className="proof-modal" role="dialog" aria-modal="true" aria-labelledby="proof-modal-title">
          <div className="proof-modal__backdrop" onClick={() => setModal(null)} />
          <div className="proof-modal__dialog">
            <div className="proof-modal__head">
              <div>
                <div className="proof-modal__eyebrow">{source.eyebrow}</div>
                <h3 className="proof-modal__title" id="proof-modal-title">{source.title}</h3>
              </div>
              <button type="button" className="proof-modal__close" onClick={() => setModal(null)} aria-label="Close evidence preview">×</button>
            </div>
            <div className="proof-modal__tabs" role="tablist">
              {source.tabs.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className={`proof-modal__tab${modal.tab === index ? " is-active" : ""}`}
                  role="tab"
                  aria-selected={modal.tab === index}
                  onClick={() => setModal({ key: modal.key, tab: index })}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="proof-modal__body">
              <p className="proof-modal__caption">{tab.caption}</p>
              {tab.img ? (
                <div className="proof-modal__img-wrap">
                  <img className="proof-modal__img" src={tab.img} alt={tab.alt} />
                </div>
              ) : null}
              {tab.table ? (
                <div className="proof-modal__table-wrap">
                  <table className="proof-modal__table">
                    <thead>
                      <tr><th>Ranking Tier</th><th>Nov 4 Baseline</th><th>Dec 9 Result</th><th>30-Day Lift</th></tr>
                    </thead>
                    <tbody>
                      {tab.table.map((row) => (
                        <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td><strong>{row[2]}</strong></td><td className="is-pos">{row[3]}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {tab.pills?.length ? (
                <div className="proof-modal__strip">
                  {tab.pills.map((pill) => (
                    <span className="proof-modal__pill" key={pill} dangerouslySetInnerHTML={{ __html: pill }} />
                  ))}
                </div>
              ) : null}
            </div>
            <div className="proof-modal__foot">
              <span className="proof-modal__meta">{source.meta}</span>
              <span className="proof-modal__esc">Press ESC or click outside to close</span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
