"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WORKFLOWS } from "../data/dashboard";

const VIEWPORT_MS = 760;
const GATE_MS = 540;
const TAB_ORDER = ["audit", "preflight", "viewport"];

function makeViewportState() {
  const stages = WORKFLOWS.viewport.stages;
  return {
    stage: 0,
    pills: stages.map(() => "queued"),
    badge: "READY",
    liveLabel: `${stages[0].label} · ${stages[0].px}`,
    pass: false,
    scan: 0,
    stepStates: WORKFLOWS.viewport.steps.map(() => "idle"),
    status: "Ready · click Run workflow to inspect",
    logs: [],
    running: false,
  };
}

function makePreflightState() {
  return {
    gate: 0,
    pills: WORKFLOWS.preflight.gates.map(() => "queued"),
    badge: "FAST-FORWARD",
    pass: false,
    scan: 0,
    stepStates: WORKFLOWS.preflight.steps.map(() => "idle"),
    status: "Ready · click Run workflow to inspect",
    logs: [],
    running: false,
  };
}

function makeAuditState() {
  return {
    evidence: 0,
    badge: "READY",
    pass: false,
    scan: 0,
    stepStates: WORKFLOWS.audit.steps.map(() => "idle"),
    status: WORKFLOWS.audit.statusReady,
    logs: [],
    running: false,
  };
}

function stepNext(states, idx) {
  return states.map((value, index) => {
    if (index < idx) return "done";
    if (index === idx) return "active";
    return value;
  });
}

export default function WorkflowsSection() {
  const [tab, setTab] = useState("audit");
  const [runToken, setRunToken] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [vp, setVp] = useState(makeViewportState);
  const [pf, setPf] = useState(makePreflightState);
  const [au, setAu] = useState(makeAuditState);
  const [auditZoom, setAuditZoom] = useState(false);
  const auditHover = useRef(false);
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
    WORKFLOWS.audit.evidence.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  useEffect(() => {
    if (!auditZoom) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setAuditZoom(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [auditZoom]);

  useEffect(() => {
    clearTimers();
    const wf = WORKFLOWS[tab];

    if (tab === "viewport") {
      setVp(makeViewportState());
      if (reduced) {
        setVp({
          ...makeViewportState(),
          stage: 3,
          pills: wf.stages.map(() => "pass"),
          badge: "0PX OVERFLOW · PASS",
          liveLabel: `${wf.stages[3].label} · ${wf.stages[3].px}`,
          pass: true,
          stepStates: wf.steps.map(() => "done"),
          status: "Done · click any device pill to inspect",
          logs: [...wf.logs],
        });
        return clearTimers;
      }
      setVp((state) => ({ ...state, running: true, status: "Running automated checks..." }));
      wf.stages.forEach((stage, idx) => {
        timers.current.push(setTimeout(() => {
          setVp((state) => ({
            ...state,
            stage: idx,
            liveLabel: `${stage.label} · ${stage.px}`,
            badge: "SCANNING OVERFLOW...",
            pass: false,
            scan: state.scan + 1,
            pills: state.pills.map((value, index) => (index === idx ? "checking" : value)),
            stepStates: stepNext(state.stepStates, idx),
            logs: wf.logs[idx] ? [...state.logs, wf.logs[idx]] : state.logs,
          }));
        }, idx * VIEWPORT_MS));
        timers.current.push(setTimeout(() => {
          setVp((state) => ({
            ...state,
            pills: state.pills.map((value, index) => (index === idx ? "pass" : value)),
            badge: "0PX OVERFLOW · PASS",
            pass: true,
          }));
        }, idx * VIEWPORT_MS + 540));
      });
      timers.current.push(setTimeout(() => {
        setVp((state) => ({
          ...state,
          stepStates: state.stepStates.map(() => "done"),
          status: "Done · click any device pill to inspect",
          running: false,
        }));
      }, wf.stages.length * VIEWPORT_MS + 200));
      return clearTimers;
    }

    if (tab === "audit") {
      setAu(makeAuditState());
      if (reduced) {
        setAu({
          ...makeAuditState(),
          evidence: wf.evidence.length - 1,
          badge: "AUDIT COMPLETE",
          pass: true,
          stepStates: wf.steps.map(() => "done"),
          status: wf.statusDone,
          logs: [...wf.logs],
        });
        return clearTimers;
      }
      setAu((state) => ({
        ...state,
        running: true,
        status: wf.statusRunning,
        badge: "RUNNING",
        stepStates: stepNext(state.stepStates, 0),
      }));

      const setSlide = (index) => {
        if (auditHover.current) return;
        setAu((state) => ({ ...state, evidence: index, scan: state.scan + 1 }));
      };

      timers.current.push(setTimeout(() => {
        setAu((state) => ({
          ...state,
          stepStates: stepNext(state.stepStates, 1),
          logs: [...state.logs, wf.logs[0]],
        }));
        setSlide(1);
      }, 1200));
      timers.current.push(setTimeout(() => {
        setAu((state) => ({
          ...state,
          stepStates: stepNext(state.stepStates, 2),
          logs: [...state.logs, wf.logs[1]],
        }));
        setSlide(2);
      }, 2400));
      timers.current.push(setTimeout(() => {
        setAu((state) => ({ ...state, logs: [...state.logs, wf.logs[2]] }));
        setSlide(3);
      }, 3600));
      timers.current.push(setTimeout(() => {
        setAu((state) => ({
          ...state,
          stepStates: stepNext(state.stepStates, 3),
          logs: [...state.logs, wf.logs[3]],
        }));
        setSlide(4);
      }, 4800));
      timers.current.push(setTimeout(() => {
        setAu((state) => ({
          ...state,
          evidence: wf.evidence.length - 1,
          badge: "AUDIT COMPLETE",
          pass: true,
          stepStates: state.stepStates.map(() => "done"),
          status: wf.statusDone,
          running: false,
          logs: [...wf.logs],
        }));
      }, 6000));
      return clearTimers;
    }

    setPf(makePreflightState());
    if (reduced) {
      setPf({
        ...makePreflightState(),
        gate: wf.gates.length - 1,
        pills: wf.gates.map(() => "pass"),
        badge: "7/7 GATES PASS",
        pass: true,
        stepStates: wf.steps.map(() => "done"),
        status: "Done · click Gates 01-07 to inspect each passed draft/schema",
        logs: [...wf.logs],
      });
      return clearTimers;
    }
    setPf((state) => ({ ...state, running: true, status: "Running automated checks..." }));
    const gateStepMs = GATE_MS;
    wf.gates.forEach((gate, idx) => {
      timers.current.push(setTimeout(() => {
        setPf((state) => ({
          ...state,
          gate: idx,
          pills: state.pills.map((value, index) => (index === idx ? "checking" : value)),
          badge: `CHECKING GATE ${idx + 1}/7...`,
          pass: false,
          scan: state.scan + 1,
        }));
      }, idx * gateStepMs));
      timers.current.push(setTimeout(() => {
        setPf((state) => ({
          ...state,
          pills: state.pills.map((value, index) => (index === idx ? "pass" : value)),
          badge: idx === wf.gates.length - 1 ? "7/7 GATES PASS" : "PASS",
          pass: true,
        }));
      }, idx * gateStepMs + 370));
    });
    const logStepMs = Math.floor((wf.gates.length * gateStepMs) / wf.steps.length);
    wf.steps.forEach((_, idx) => {
      timers.current.push(setTimeout(() => {
        setPf((state) => ({
          ...state,
          stepStates: stepNext(state.stepStates, idx),
          logs: wf.logs[idx] ? [...state.logs, wf.logs[idx]] : state.logs,
        }));
      }, idx * logStepMs));
    });
    timers.current.push(setTimeout(() => {
      setPf((state) => ({
        ...state,
        stepStates: state.stepStates.map(() => "done"),
        status: "Done · click Gates 01-07 to inspect each passed draft/schema",
        running: false,
      }));
    }, wf.gates.length * gateStepMs + 220));
    return clearTimers;
  }, [tab, runToken, reduced, clearTimers]);

  const wf = WORKFLOWS[tab];
  const demo = tab === "viewport" ? vp : tab === "preflight" ? pf : au;

  const selectViewport = (idx) => {
    clearTimers();
    const stage = WORKFLOWS.viewport.stages[idx];
    setVp((state) => ({
      ...state,
      stage: idx,
      liveLabel: `${stage.label} · ${stage.px}`,
      badge: "0PX OVERFLOW · PASS",
      pass: true,
      scan: state.scan + 1,
      pills: state.pills.map((value, index) => (index === idx ? "pass" : value)),
      running: false,
    }));
  };

  const selectGate = (idx) => {
    clearTimers();
    setPf((state) => ({
      ...state,
      gate: idx,
      pills: state.pills.map((value, index) => (index === idx ? "pass" : value)),
      badge: `GATE ${idx + 1}/7 · PASS`,
      pass: true,
      scan: state.scan + 1,
      running: false,
    }));
  };

  const selectAuditEvidence = (index) => {
    clearTimers();
    const total = WORKFLOWS.audit.evidence.length;
    const next = ((index % total) + total) % total;
    setAu((state) => ({
      ...state,
      evidence: next,
      scan: state.scan + 1,
      badge: "PAUSED",
      pass: false,
      status: WORKFLOWS.audit.statusPaused,
      running: false,
    }));
  };

  return (
    <section className="workflows" id="workflows" aria-labelledby="workflows-title">
      <div className="container">
        <span className="eyebrow">Workflows &amp; automation</span>

        <h2 className="workflows__title" id="workflows-title">Automating the <em>repeatable work</em></h2>

        <div className="workflows__intro-row">
          <p className="workflows__sub">
            I automate the repetitive parts of technical SEO, content QA, and responsive testing so I can spend more time on strategy: verifying sources, prioritizing what moves the needle, and reviewing pages before they go live. Here are three real workflows I built and ran at Dream Assurance.
          </p>
          <div className="human-pill">
            <span className="human-pill__dot" />
            <span>Human-reviewed before anything ships</span>
          </div>
        </div>

        <div className="wf-selector-head">
          <span>Three real workflows</span>
          <span>Pick one to see how it runs</span>
        </div>

        <div className="wf-tabs" role="tablist" aria-label="Dream Assurance workflows">
          {TAB_ORDER.map((key) => {
            const item = WORKFLOWS[key];
            return (
            <button
              key={key}
              type="button"
              className={`wf-tab${tab === key ? " is-active" : ""}`}
              role="tab"
              aria-selected={tab === key}
              data-wf={key}
              onClick={() => setTab(key)}
            >
              <div className="wf-tab__kicker">{item.tab}</div>
              <div className="wf-tab__sub">{item.tabSub}</div>
            </button>
            );
          })}
        </div>

        <div className="wf-stage" data-tab={tab}>
          <div>
            <div className="wf-left__eyebrow">{wf.eyebrow}</div>
            <div className="wf-left__client">{wf.client}</div>
            <div className="wf-left__scope">{wf.scope}</div>
            <h3 className="wf-left__headline">{wf.headline}</h3>

            <div className="wf-why">
              <div className="wf-why__label">Why I built it</div>
              <p className="wf-why__text">{wf.why}</p>
            </div>

            <ol className="wf-steps" aria-label={`${wf.tab} workflow`}>
              {wf.steps.map((step, idx) => (
                <li className={`wf-step${demo.stepStates[idx] === "active" ? " is-active" : ""}${demo.stepStates[idx] === "done" ? " is-done" : ""}`} key={step.title}>
                  <span className="wf-step__badge">{idx + 1}</span>
                  <div>
                    <div className="wf-step__title">{step.title}</div>
                    <div className="wf-step__desc">{step.desc}</div>
                  </div>
                </li>
              ))}
            </ol>

            {wf.manual ? (
              <p className="manual">
                <b>What stays manual:</b>
                {wf.manual.replace("What stays manual:", "")}
              </p>
            ) : null}
          </div>

          <div>
            <div className="wf-window">
              <div className="wf-window__bar">
                <span className="wf-dot wf-dot--red" />
                <span className="wf-dot wf-dot--yellow" />
                <span className="wf-dot wf-dot--green" />
                <span className="wf-window__title">{wf.windowTitle}</span>
              </div>
              <div className="wf-window__body">
                {tab === "viewport" ? (
                  <div className="vp-demo">
                    <div className="vp-demo__bar">
                      <span className="vp-demo__readout">
                        <span className={`vp-demo__dot${vp.pass ? " is-pass" : ""}`} />
                        <span>{vp.liveLabel}</span>
                      </span>
                      <span className={`vp-demo__badge${vp.pass ? " is-pass" : ""}`}>{vp.badge}</span>
                    </div>
                    <div className="vp-stage-canvas">
                      <div className={`vp-device${vp.pass ? " is-pass" : ""}`} data-mode={WORKFLOWS.viewport.stages[vp.stage].mode}>
                        <div className="vp-device__chrome">
                          <span className="vp-device__dots"><i /><i /><i /></span>
                          <span className="vp-device__url">dreamassurancegroup.com/business-insurance/</span>
                          <span className="vp-device__notch" />
                        </div>
                        <div className="vp-viewport-frame">
                          {WORKFLOWS.viewport.stages.map((stage, idx) => (
                            <img
                              key={stage.mode}
                              className={`vp-shot${vp.stage === idx ? " is-active" : ""}`}
                              src={stage.img}
                              alt={`Dream Assurance Business Insurance page rendered at ${stage.px}`}
                            />
                          ))}
                        </div>
                        <div key={`scan-${vp.scan}`} className={vp.scan ? "vp-scanline is-scanning" : "vp-scanline"} />
                      </div>
                    </div>
                    <div className="vp-steps-bar">
                      {WORKFLOWS.viewport.stages.map((stage, idx) => (
                        <button
                          type="button"
                          className={`vp-pill-btn${vp.pills[idx] === "checking" ? " is-checking" : ""}${vp.pills[idx] === "pass" ? " is-pass" : ""}`}
                          key={stage.mode}
                          onClick={() => selectViewport(idx)}
                        >
                          <div className="vp-pill-btn__top"><span>{stage.px}</span><span className="vp-pill-btn__st">{vp.pills[idx] === "pass" ? "PASS" : vp.pills[idx] === "checking" ? "Scanning" : "Queued"}</span></div>
                          <div className="vp-pill-btn__sub">{stage.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : tab === "audit" ? (
                  <div className="au-evidence">
                    <div className="vp-demo__bar">
                      <span className="vp-demo__readout">
                        <span className={`vp-demo__dot${au.pass ? " is-pass" : ""}`} />
                        <span>{wf.readout}</span>
                      </span>
                      <span className={`vp-demo__badge${au.pass ? " is-pass" : ""}`}>{au.badge}</span>
                    </div>
                    <div
                      className="au-frame"
                      role="button"
                      tabIndex={0}
                      aria-label="Open the current audit slide at full size"
                      onMouseEnter={() => { auditHover.current = true; }}
                      onMouseLeave={() => { auditHover.current = false; }}
                      onClick={() => setAuditZoom(true)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowLeft") { event.preventDefault(); selectAuditEvidence(au.evidence - 1); }
                        if (event.key === "ArrowRight") { event.preventDefault(); selectAuditEvidence(au.evidence + 1); }
                      }}
                    >
                      <img
                        className="au-frame__img"
                        key={wf.evidence[au.evidence].src}
                        src={wf.evidence[au.evidence].src}
                        alt={wf.evidence[au.evidence].alt}
                      />
                      <span className="au-caption">
                        <span>
                          <b>{wf.evidence[au.evidence].title}</b>
                          <small>{wf.evidence[au.evidence].caption}</small>
                        </span>
                        <span className="au-count">{au.evidence + 1} / {wf.evidence.length}</span>
                      </span>
                      <button className="au-arrow au-arrow--prev" type="button" aria-label="Previous audit slide" onClick={(event) => { event.stopPropagation(); selectAuditEvidence(au.evidence - 1); }}>←</button>
                      <button className="au-arrow au-arrow--next" type="button" aria-label="Next audit slide" onClick={(event) => { event.stopPropagation(); selectAuditEvidence(au.evidence + 1); }}>→</button>
                      <span key={`scan-${au.scan}`} className={au.scan ? "vp-scanline is-scanning" : "vp-scanline"} />
                    </div>
                    <div className="au-filmstrip" role="group" aria-label="Audit slides">
                      {wf.evidence.map((item, idx) => (
                        <button
                          className={`au-film${au.evidence === idx ? " is-active" : ""}`}
                          type="button"
                          key={item.src}
                          onClick={() => selectAuditEvidence(idx)}
                          aria-current={au.evidence === idx ? "true" : undefined}
                        >
                          <img src={item.src} alt="" />
                          <span>{item.thumb}</span>
                        </button>
                      ))}
                    </div>
                    <p className="au-hint">{wf.hint}</p>
                  </div>
                ) : (
                  <div className="pf-demo">
                    <div className="vp-demo__bar">
                      <span className="vp-demo__readout">
                        <span className={`vp-demo__dot${pf.pass ? " is-pass" : ""}`} />
                        <span>{WORKFLOWS.preflight.gates[pf.gate].title}</span>
                      </span>
                      <span className={`vp-demo__badge${pf.pass ? " is-pass" : ""}`}>{pf.badge}</span>
                    </div>
                    <div className={`pf-canvas${pf.pass ? " is-pass" : ""}`}>
                      <div className="pf-canvas__bar">
                        <span className="pf-canvas__file">{WORKFLOWS.preflight.gates[pf.gate].file}</span>
                        <span className="pf-canvas__tag">{WORKFLOWS.preflight.gates[pf.gate].tag}</span>
                      </div>
                      <div className="pf-slides">
                        {WORKFLOWS.preflight.gates.map((gate, idx) => (
                          <div className={`pf-slide${pf.gate === idx ? " is-active" : ""}`} key={gate.num} dangerouslySetInnerHTML={{ __html: gate.body }} />
                        ))}
                      </div>
                      <div key={`scan-${pf.scan}`} className={pf.scan ? "vp-scanline is-scanning" : "vp-scanline"} />
                    </div>
                    <div className="pf-pills">
                      {WORKFLOWS.preflight.gates.map((gate, idx) => (
                        <button
                          type="button"
                          className={`pf-pill${pf.pills[idx] === "checking" ? " is-checking" : ""}${pf.pills[idx] === "pass" ? " is-pass" : ""}${pf.gate === idx ? " is-current" : ""}`}
                          key={gate.num}
                          onClick={() => selectGate(idx)}
                        >
                          <div className="pf-pill__num">{gate.num}</div>
                          <div className="pf-pill__lbl">{gate.short}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="wf-window__foot">
                <span>{wf.footLeft}</span>
                <strong>{wf.footRight}</strong>
              </div>
            </div>

            {wf.stats4 ? (
              <div className="wf-stats">
                {wf.stats4.map((stat) => (
                  <div className="wf-stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            ) : wf.statLeft ? (
              <div className="wf-stats-bar">
                <span>{wf.statLeft}</span>
                <span>{wf.statRight}</span>
              </div>
            ) : null}

            <div className="wf-controls">
              <button type="button" className="wf-run-btn" onClick={() => setRunToken((value) => value + 1)} disabled={demo.running}>
                {demo.running ? "Running" : demo.stepStates?.every((state) => state === "done") ? "Run again" : "Run workflow"}
              </button>
              {tab === "audit" ? (
                <a
                  className="download-btn"
                  href={wf.download.href}
                  download
                  aria-label={wf.download.aria}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>
                  <span><b>{wf.download.label}</b><small>{wf.download.helper}</small></span>
                </a>
              ) : null}
              <span className="wf-status-text">{demo.status}</span>
            </div>

            <div className="wf-terminal" aria-live="polite">
              {demo.logs.map((line, index) => (
                <div className="wf-terminal__line" key={`${line}-${index}`}>{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {tab === "audit" && auditZoom ? (
        <div className="au-lightbox" role="dialog" aria-modal="true" aria-label="Audit slide preview" onClick={(event) => { if (event.target === event.currentTarget) setAuditZoom(false); }}>
          <button className="au-lightbox__close" type="button" onClick={() => setAuditZoom(false)}>Close ×</button>
          <img src={wf.evidence[au.evidence].src} alt={wf.evidence[au.evidence].alt} />
          <div className="au-lightbox__caption">{wf.evidence[au.evidence].title} · {wf.evidence[au.evidence].caption}</div>
        </div>
      ) : null}
    </section>
  );
}
