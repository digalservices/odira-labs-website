"use client";

import { useEffect, useState } from "react";

const stages = [
  {
    tab: "Survey",
    title: "Drone flies the stockpile",
    text: "A planned flight path covers the heap and captures overlapping images.",
  },
  {
    tab: "3D model",
    title: "Images become a 3D surface",
    text: "The survey is processed into a mesh and a volume is estimated.",
    value: "12,480 m³",
    label: "Estimated volume",
  },
  {
    tab: "Compare",
    title: "Survey is compared with ERP stock",
    text: "The measured figure is placed next to the book stock in the ERP.",
  },
  {
    tab: "Review",
    title: "Difference is flagged for review",
    text: "The gap goes to the stock team as a reconciliation item.",
    value: "−620 m³",
    label: "Difference (−4.7%)",
  },
];

export default function DroneDemo() {
  const [stage, setStage] = useState(0);
  const [auto, setAuto] = useState(true);

  // Plays through the four stages until the visitor picks one
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStage((s) => (s + 1) % stages.length), 3800);
    return () => clearInterval(t);
  }, [auto]);

  const s = stages[stage];

  return (
    <div className="demo">
      <div className="demo-top">
        <span className="demo-tag">Illustrative simulation</span>
        <div className="tabs" role="tablist" aria-label="Drone survey stages">
          {stages.map((st, i) => (
            <button
              key={st.tab}
              type="button"
              role="tab"
              aria-selected={stage === i}
              className={stage === i ? "is-on" : ""}
              onClick={() => {
                setStage(i);
                setAuto(false);
              }}
            >
              {st.tab}
            </button>
          ))}
        </div>
      </div>

      <svg className="scene" viewBox="0 0 480 240" role="img" aria-label="Diagram of a drone surveying a stockpile">
        <defs>
          <clipPath id="pile-clip">
            <path d="M60 200 L150 96 L205 132 L262 70 L350 150 L420 200 Z" />
          </clipPath>
          <linearGradient id="pile-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2c4a" />
            <stop offset="1" stopColor="#0d1728" />
          </linearGradient>
        </defs>

        <line x1="20" y1="200" x2="460" y2="200" className="s-ground" />
        <path d="M60 200 L150 96 L205 132 L262 70 L350 150 L420 200 Z" fill="url(#pile-fill)" className="s-pile" />

        {/* 3D mesh */}
        <g clipPath="url(#pile-clip)" className={`s-mesh${stage >= 1 ? " is-on" : ""}`}>
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`a${i}`} x1={20 + i * 30} y1="210" x2={140 + i * 30} y2="50" />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`b${i}`} x1={-40 + i * 30} y1="50" x2={80 + i * 30} y2="210" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`c${i}`} x1="40" y1={80 + i * 22} x2="440" y2={80 + i * 22} />
          ))}
        </g>

        {/* Flight path and drone */}
        <g className={`s-flight${stage === 0 ? " is-on" : ""}`}>
          <path d="M40 44 H440" className="s-path" />
          <g className="s-drone">
            <path d="M0 0 L-26 150 H26 Z" className="s-cone" />
            <rect x="-9" y="-4" width="18" height="8" rx="2" />
            <line x1="-20" y1="-6" x2="-8" y2="-6" />
            <line x1="8" y1="-6" x2="20" y2="-6" />
          </g>
        </g>

        {/* Compare bars */}
        <g className={`s-bars${stage >= 2 ? " is-on" : ""}`}>
          <rect x="300" y="24" width="160" height="62" rx="6" className="s-card" />
          <text x="312" y="43" className="s-small">ERP BOOK STOCK</text>
          <rect x="312" y="48" width="136" height="6" rx="3" className="s-bar-a" />
          <text x="312" y="70" className="s-small">DRONE SURVEY</text>
          <rect x="312" y="75" width="129.5" height="6" rx="3" className="s-bar-b" />
        </g>

        {/* Flag */}
        <g className={`s-flag${stage === 3 ? " is-on" : ""}`}>
          <circle cx="262" cy="70" r="14" />
          <circle cx="262" cy="70" r="4" />
        </g>
      </svg>

      <div className="demo-read" aria-live="polite">
        <div>
          <p className="demo-step">
            Step {stage + 1} of {stages.length}
          </p>
          <h4>{s.title}</h4>
          <p>{s.text}</p>
        </div>
        {stage === 2 ? (
          <dl className="demo-figs">
            <div>
              <dt>ERP book stock</dt>
              <dd>13,100 m³</dd>
            </div>
            <div>
              <dt>Drone survey</dt>
              <dd>12,480 m³</dd>
            </div>
          </dl>
        ) : s.value ? (
          <dl className="demo-figs">
            <div>
              <dt>{s.label}</dt>
              <dd className={stage === 3 ? "is-warn" : ""}>{s.value}</dd>
            </div>
          </dl>
        ) : null}
      </div>
      <p className="demo-foot">Example figures only, not from a real site.</p>
    </div>
  );
}
