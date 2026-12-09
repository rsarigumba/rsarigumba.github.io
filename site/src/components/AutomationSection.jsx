"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WORKFLOW = {
  id: "content",
  tab: "Content preflight",
  client: "Dream Assurance",
  meta: "291-page insurance site · 2025",
  kicker: "Pre-publish workflow",
  title: "Catch layout and SEO bugs before a page ever hits the CMS",
  goal:
    "Most blog templates break in the last mile: a broken related-query block, a missing phone CTA, or a heading that wraps badly on mobile. This workflow pulls the live page, localizes assets, builds layout variants, and checks everything across three screen widths before handoff.",
  steps: [
    ["Pull the live page", "Grab the existing post, images, author details, and related-query data."],
    ["Generate page previews", "Localize the images and render the article alongside its related-content blocks."],
    ["Run preflight QA", "Generate 82 QA artifacts covering heading hierarchy, internal links, CTAs, related queries, and edge cases."],
    ["Package for sign-off", "Export 390px, 1440px, and 3840px previews so I can fact-check claims and review the copy before publishing."],
  ],
  manual: "checking sources and claims, editing for brand voice, and approving pages before they go live.",
  log: [
    "live post fetched · assets localized",
    "related-query block rendered",
    "82 QA artifacts generated",
    "390 / 1440 / 3840 previews ready",
  ],
  output: {
    browser: "Dream Assurance · generated previews",
    image: "/automation/da-related.png",
    mobileImage: "/automation/da-mobile.png",
    alt: "Generated Dream Assurance blog preview showing related articles at desktop width.",
    mobileAlt: "Generated Dream Assurance mobile preview showing article copy and sticky CTA.",
    caption: "4 page types · 82 QA artifacts · 3 viewports",
    meta: ["390 / 1440 / 3840 previews", "Responsive CTA & related-query checks"],
  },
};

const STATS = [
  ["291", "Dream Assurance pages in scope"],
  ["82", "QA artifacts per page batch"],
  ["3", "Viewports checked · 390 / 1440 / 3840"],
  ["4", "Page types per preflight run"],
];

export default function AutomationSection() {
  const [done, setDone] = useState([]);
  const [logs, setLogs] = useState([]);
  const [running, setRunning] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const timers = useRef([]);
  const output = WORKFLOW.output;

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current = [];
  }, []);

  const run = useCallback(() => {
    clearTimers();
    setDone([]);
    setLogs([]);
    setRunning(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduce ? 0 : 420;
    WORKFLOW.steps.forEach((_, index) => {
      timers.current.push(
        setTimeout(() => {
          setDone((current) => [...current, index]);
        }, speed * (index + 1))
      );
    });
    WORKFLOW.log.forEach((line, index) => {
      timers.current.push(
        setTimeout(() => {
          setLogs((current) => [...current, line]);
        }, speed * (index + 1))
      );
    });
    timers.current.push(
      setTimeout(() => setRunning(false), speed * (WORKFLOW.steps.length + 1) + 180)
    );
  }, [clearTimers]);

  useEffect(() => {
    run();
    return clearTimers;
  }, [run, clearTimers]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="automation" id="automation" aria-labelledby="automation-title">
      <div className="container">
        <div className="auto-head">
          <div>
            <span className="eyebrow">Workflows &amp; automation</span>
            <h2 className="auto-title" id="automation-title">
              Automating the <em>repeatable work</em>
            </h2>
            <p className="auto-sub">
              I automate the repetitive parts of SEO and GEO so I can spend more time on strategy: fact-checking
              sources, editing for brand voice, and reviewing pages before they go live. Here is a real output from the
              pre-publish workflow I built at Dream Assurance.
            </p>
          </div>
          <div className="auto-badge"><i aria-hidden="true" /> Human-checked before anything ships</div>
        </div>

        <div className="auto-tabs-head">
          <span>One live workflow</span>
          <span>See how it runs end to end</span>
        </div>
        <div className="auto-tabs auto-tabs--single" role="tablist" aria-label="Live workflow">
          <button
            className="auto-tab"
            id={`automation-tab-${WORKFLOW.id}`}
            role="tab"
            type="button"
            aria-selected="true"
            aria-controls={`automation-panel-${WORKFLOW.id}`}
            aria-label={`${WORKFLOW.tab}, ${WORKFLOW.client}`}
            data-automation-tab="true"
            data-automation={WORKFLOW.id}
            data-client={WORKFLOW.client}
            data-automation-label={WORKFLOW.tab}
            tabIndex={0}
          >
            <span className="auto-tab__label">{WORKFLOW.tab}</span>
            <span className="auto-tab__client">{WORKFLOW.client}</span>
          </button>
        </div>

        <div
          className="auto-panel is-active"
          id={`automation-panel-${WORKFLOW.id}`}
          role="tabpanel"
          aria-labelledby={`automation-tab-${WORKFLOW.id}`}
        >
          <div className="auto-panel__left">
            <div className="auto-kicker">{WORKFLOW.kicker}</div>
            <div className="auto-client">
              {WORKFLOW.client}
              <span>{WORKFLOW.meta}</span>
            </div>
            <h3 className="auto-h3">{WORKFLOW.title}</h3>
            <p className="auto-goal"><strong>Why I built it</strong> {WORKFLOW.goal}</p>
            <ol className="flow" aria-label={`${WORKFLOW.tab} workflow`}>
              {WORKFLOW.steps.map(([title, body], index) => (
                <li className={`flow-step${done.includes(index) ? " is-done" : ""}`} key={title}>
                  <span className="flow-step__dot"><span>{index + 1}</span></span>
                  <span className="flow-step__copy">
                    <strong>{title}</strong>
                    <em>{body}</em>
                  </span>
                </li>
              ))}
            </ol>
            <p className="manual"><b>What stays manual:</b> {WORKFLOW.manual}</p>
          </div>

          <div className={`output${done.length === WORKFLOW.steps.length ? " is-ready" : ""}`}>
            <div className="output-shell">
              <div className="browser-bar"><i /><i /><i /><em>{output.browser}</em></div>
              <div className="device-row">
                <div className="device">
                  <button
                    className="shot shot--desktop"
                    type="button"
                    onClick={() => setLightbox({ src: output.image, alt: output.alt })}
                    aria-label="Open full desktop content preview"
                    data-automation-output="desktop_preview"
                    data-automation={WORKFLOW.id}
                    data-client={WORKFLOW.client}
                  >
                    <img src={output.image} alt={output.alt} />
                  </button>
                </div>
                <div className="device device--phone">
                  <button
                    className="shot"
                    type="button"
                    onClick={() => setLightbox({ src: output.mobileImage, alt: output.mobileAlt })}
                    aria-label="Open full mobile content preview"
                    data-automation-output="mobile_preview"
                    data-automation={WORKFLOW.id}
                    data-client={WORKFLOW.client}
                  >
                    <img src={output.mobileImage} alt={output.mobileAlt} />
                  </button>
                </div>
              </div>
              <div className="caption"><span>Actual output</span><b>{output.caption}</b></div>
            </div>
            <div className="output-meta">
              {output.meta.map((item) => <span key={item}>{item}</span>)}
            </div>
            <div className="run-row">
              <button className="run-btn" type="button" onClick={run} disabled={running} data-automation-run="true" data-automation={WORKFLOW.id} data-client={WORKFLOW.client}>
                {running ? "Running" : "Run workflow"}
              </button>
              <span className={`run-status${!running && done.length === WORKFLOW.steps.length ? " is-live" : ""}`}>
                {running ? "Running" : done.length === WORKFLOW.steps.length ? "Done · ready for human review" : "Ready"}
              </span>
            </div>
            <div className="log" aria-live="polite">
              {logs.map((line, index) => <div key={`${line}-${index}`}>{line}</div>)}
            </div>
          </div>
        </div>

        <div className="auto-stats" aria-label="Automation evidence at a glance">
          {STATS.map(([value, label]) => (
            <div className="auto-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="auto-lightbox is-open"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded automation output"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightbox(null);
          }}
        >
          <button className="auto-lightbox__close" type="button" onClick={() => setLightbox(null)}>Close ×</button>
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      )}
    </section>
  );
}
