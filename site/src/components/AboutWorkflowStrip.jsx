"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MIN = 12;
const MAX = 88;

const clamp = (value) => Math.max(MIN, Math.min(MAX, value));

const CODE_BLOCK = `<span class="c-cmt">&lt;!-- Gate 04: Visible HTML &lt;details&gt; --&gt;</span>
&lt;<span class="c-tag">details</span> <span class="c-attr">class</span>=<span class="c-str">"dag-faq-item"</span>&gt;
  &lt;<span class="c-tag">summary</span>&gt;Do I Need Liquor Liability Insurance
    if I Only Serve Beer and Wine?&lt;/<span class="c-tag">summary</span>&gt;
  &lt;<span class="c-tag">p</span>&gt;Yes, Liquor Liability insurance applies to any
    commercial alcohol service, including beer,
    wine, and spirits.&lt;/<span class="c-tag">p</span>&gt;
&lt;/<span class="c-tag">details</span>&gt;

<span class="c-cmt">// Gate 04 + 05: Verbatim JSON-LD Parity</span>
{
  <span class="c-key">"@type"</span>: <span class="c-str">"Question"</span>,
  <span class="c-key">"name"</span>: <span class="c-str">"Do I Need Liquor Liability Insurance if I Only Serve Beer and Wine?"</span>,
  <span class="c-key">"acceptedAnswer"</span>: {
    <span class="c-key">"@type"</span>: <span class="c-str">"Answer"</span>,
    <span class="c-key">"text"</span>: <span class="c-str">"Yes, Liquor Liability insurance applies to any commercial alcohol service..."</span>
  }
}

<span class="c-cmt">// Gate 07 + Playwright 11-Viewport Sweep</span>
<span class="c-ok">overflowX: 0px (320px to 2560px) &middot; CLS 0.013</span>`;

export default function AboutWorkflowStrip() {
  const frameRef = useRef(null);
  const rafRef = useRef(null);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);
  const startRef = useRef(null);
  const [pos, setPos] = useState(52);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      cancelAnimationFrame(rafRef.current);
      setPos(52);
      return undefined;
    }
    const tick = (now) => {
      if (!draggingRef.current && !pausedRef.current) {
        if (startRef.current == null) startRef.current = now;
        const elapsed = (now - startRef.current) / 1000;
        setPos(clamp(50 + Math.sin(elapsed * 0.85) * 26));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [reduced]);

  const updateFromClientX = useCallback((clientX) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      if (draggingRef.current) updateFromClientX(event.clientX);
    };
    const onUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      frameRef.current?.classList.remove("is-dragging");
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [updateFromClientX]);

  const onPointerDown = (event) => {
    draggingRef.current = true;
    pausedRef.current = true;
    frameRef.current?.classList.add("is-dragging");
    try {
      frameRef.current?.setPointerCapture(event.pointerId);
    } catch {}
    updateFromClientX(event.clientX);
  };

  const onPointerEnter = () => {
    pausedRef.current = true;
  };

  const onPointerLeave = () => {
    if (!draggingRef.current) {
      pausedRef.current = false;
      startRef.current = null;
    }
  };

  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    pausedRef.current = true;
    setPos((value) => clamp(value + (event.key === "ArrowRight" ? 5 : -5)));
  };

  return (
    <section className="about-strip-wrap" aria-labelledby="about-wf-title">
      <div className="container">
        <div className="about-wf-card">
          <div className="about-wf-card__left">
            <span className="eyebrow">Workflows &amp; automation</span>
            <h2 className="about-wf-card__title" id="about-wf-title">
              Automate the repeatable work, keep the strategy <em>human</em>
            </h2>
            <p className="about-wf-card__desc">
              I build Python and Playwright QA systems to catch schema drift, layout overflow, and factual errors before pages ever reach a CMS. On the Dream Assurance rebuild, those runners handled repeatable preflight checks across 237 URLs so I could stay focused on commercial strategy, primary-source verification, and final review.
            </p>
            <div className="about-wf-card__actions">
              <a className="about-wf-card__cta" href="/#workflows">
                <span>See how the workflows run</span>
                <span className="about-wf-card__arrow" aria-hidden="true">→</span>
              </a>
              <span className="about-wf-card__hint">Drag divider or watch live wipe</span>
            </div>
          </div>

          <div
            className="about-wipe"
            ref={frameRef}
            aria-label="Interactive comparison between preflight HTML and JSON-LD code on the left and the shipped Dream Assurance page on the right"
            onPointerDown={onPointerDown}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
          >
            <div className="about-wipe__after">
              <img src="/images/vp-shots/desktop.jpg" alt="Shipped Dream Assurance commercial insurance page rendered at 1440px" />
              <span className="about-wipe__corner">Shipped · 1440px</span>
            </div>

            <div className="about-wipe__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <div className="about-wipe__code-wrap">
                <div className="about-wipe__code-head">
                  <span>restaurant-insurance-2026-12-03.html + .json</span>
                  <span className="about-wipe__corner-inline">Code + QA</span>
                </div>
                <pre className="about-wipe__pre" dangerouslySetInnerHTML={{ __html: CODE_BLOCK }} />
              </div>
            </div>

            <div
              className="about-wipe__divider"
              role="slider"
              tabIndex={0}
              aria-label="Drag to compare Code + QA with Shipped page"
              aria-valuemin={MIN}
              aria-valuemax={MAX}
              aria-valuenow={Math.round(pos)}
              style={{ left: `${pos}%` }}
              onKeyDown={onKeyDown}
            >
              <span className="about-wipe__line" />
              <span className="about-wipe__handle">Code + QA ↔ Shipped</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
