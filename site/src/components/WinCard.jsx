"use client";

import { useState } from "react";

export default function WinCard({ item }) {
  const [open, setOpen] = useState(false);
  const visual = item.visual;

  const content = (
    <>
      <div className="win-card__client">{item.client}</div>
      <div className="win-card__metric">{item.metric}</div>
      <div className="win-card__desc">{item.desc}</div>
      <div className="win-card__meta">{item.source}</div>
      {item.tags.map((tag) => (
        <span className="win-card__tag" key={tag}>{tag}</span>
      ))}
    </>
  );

  return (
    <button
      type="button"
      className={`win-card win-card--interactive${open ? " is-open" : ""}`}
      onClick={() => setOpen((value) => !value)}
      aria-expanded={open}
    >
      {content}

      {visual && (
        <span
          className="win-card__visual"
          style={{ opacity: open ? 1 : 0, transform: open ? "none" : "translateY(10px)" }}
          aria-hidden={!open}
        >
          {visual.type === "image" && <img src={visual.src} alt={`${item.client} results`} />}
        </span>
      )}
    </button>
  );
}
