"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WORKFLOWS } from "../data/dashboard";

const VIEWPORT_MS = 760;
const GATE_MS = 540;
const AUDIT_ROW_MS = 520;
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
    rows: WORKFLOWS.audit.rows.map(() => "queued"),
    badge: "READY",
    pass: false,
    scan: 0,
    stepStates: WORKFLOWS.audit.steps.map(() => "idle"),
    status: "Ready · click Run workflow to inspect",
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
          rows: wf.rows.map(() => "verified"),
          badge: "AUDIT COMPLETE",
          pass: true,
          stepStates: wf.steps.map(() => "done"),
          status: "Done · workbook ready for review",
          logs: [...wf.logs],
        });
        return clearTimers;
      }
      setAu((state) => ({ ...state, running: true, status: "Running automated checks..." }));
      const rowStepMs = AUDIT_ROW_MS;
      wf.rows.forEach((_, idx) => {
        timers.current.push(setTimeout(() => {
          setAu((state) => ({
            ...state,
            rows: state.rows.map((value, index) => (index === idx ? "checking" : value)),
            badge: "AUDITING...",
            pass: false,
            scan: state.scan + 1,
          }));
        }, idx * rowStepMs));
        timers.current.push(setTimeout(() => {
          setAu((state) => ({
            ...state,
            rows: state.rows.map((value, index) => (index === idx ? "verified" : value)),
            badge: idx === wf.rows.length - 1 ? "AUDIT COMPLETE" : "AUDITING...",
            pass: idx === wf.rows.length - 1,
          }));
        }, idx * rowStepMs + 340));
      });
      const auditLogMs = Math.floor((wf.rows.length * rowStepMs) / wf.steps.length);
      wf.steps.forEach((_, idx) => {
        timers.current.push(setTimeout(() => {
          setAu((state) => ({
            ...state,
            stepStates: stepNext(state.stepStates, idx),
            logs: wf.logs[idx] ? [...state.logs, wf.logs[idx]] : state.logs,
          }));
        }, idx * auditLogMs));
      });
      timers.current.push(setTimeout(() => {
        setAu((state) => ({
          ...state,
          rows: state.rows.map(() => "verified"),
          badge: "AUDIT COMPLETE",
          pass: true,
          stepStates: state.stepStates.map(() => "done"),
          status: "Done · workbook ready for review",
          running: false,
        }));
      }, wf.rows.length * rowStepMs + 220));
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

  return (
    <section className="workflows" id="workflows" aria-labelledby="workflows-title">
      <div className="container">
        <span className="eyebrow">Workflows &amp; automation</span>

        <h2 className="workflows__title" id="workflows-title">Automating the <em>repeatable work</em></h2>

        <div className="workflows__intro-row">
          <p className="workflows__sub">
            I automate the repetitive parts of SEO, GEO, and front-end QA so I can spend more time on strategy: verifying sources, prioritizing fixes, and reviewing every page before it goes live. Here are three live workflows I built and ran for Dream Assurance.
          </p>
          <div className="human-pill">
            <span className="human-pill__dot" />
            <span>Human-checked before anything ships</span>
          </div>
        </div>

        <div className="wf-selector-head">
          <span>Three live workflows</span>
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

        <div className="wf-stage">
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
                  <div className="au-demo">
                    <div className="vp-demo__bar">
                      <span className="vp-demo__readout">
                        <span className={`vp-demo__dot${au.pass ? " is-pass" : ""}`} />
                        <span>Dream Assurance · technical audit workbook</span>
                      </span>
                      <span className={`vp-demo__badge${au.pass ? " is-pass" : ""}`}>{au.badge}</span>
                    </div>
                    <div className="au-sheet">
                      <div className="au-sheet__head">
                        <span>Technical audit workbook · Overview</span>
                        <span className="au-sheet__count">237 URLs · 36 states</span>
                      </div>
                      <div className="au-table-wrap">
                        <table className="au-table" aria-label="Dream Assurance technical audit checks">
                          <thead>
                            <tr><th>Check</th><th>Scope</th><th>Evidence</th><th>Status</th></tr>
                          </thead>
                          <tbody>
                            {WORKFLOWS.audit.rows.map((row, idx) => (
                              <tr className={`au-row${au.rows[idx] === "checking" ? " is-checking" : ""}${au.rows[idx] === "verified" ? " is-verified" : ""}`} key={row.check}>
                                <td className="au-row__check">{row.check}</td>
                                <td>{row.scope}</td>
                                <td>{row.evidence}</td>
                                <td className="au-row__status">{au.rows[idx] === "verified" ? "Verified" : au.rows[idx] === "checking" ? "Auditing" : "Queued"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="au-sheet__foot">CWV 73 → 86/100 · CLS 0.085 → 0.013 · 0 JS errors</div>
                      <div key={`scan-${au.scan}`} className={au.scan ? "vp-scanline is-scanning" : "vp-scanline"} />
                    </div>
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

            <div className="wf-stats-bar">
              <span>{wf.statLeft}</span>
              <span>{wf.statRight}</span>
            </div>

            <div className="wf-controls">
              <button type="button" className="wf-run-btn" onClick={() => setRunToken((value) => value + 1)} disabled={demo.running}>
                {demo.running ? "Running" : "Run workflow"}
              </button>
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
    </section>
  );
}
