"use client";

import { useState } from "react";

const scenarios = [
  {
    id: "ppe",
    tab: "PPE",
    event: "Possible missing helmet",
    place: "Crusher house, Camera 2",
    time: "14:32:08",
  },
  {
    id: "proximity",
    tab: "Proximity",
    event: "Possible worker near moving equipment",
    place: "Loading point, Camera 5",
    time: "09:17:41",
  },
  {
    id: "conveyor",
    tab: "Conveyor",
    event: "Possible belt mis-tracking",
    place: "Conveyor BC-3, Camera 7",
    time: "21:05:26",
  },
];

function Person({ x, helmet = true }: { x: number; helmet?: boolean }) {
  return (
    <g className="v-person">
      <circle cx={x} cy="112" r="9" />
      {helmet ? <path d={`M${x - 10} 110 a10 10 0 0 1 20 0 Z`} className="v-helmet" /> : null}
      <path d={`M${x - 11} 172 V138 a11 11 0 0 1 22 0 V172 Z`} />
    </g>
  );
}

export default function SafetyDemo() {
  const [i, setI] = useState(0);
  const [verified, setVerified] = useState(false);
  const sc = scenarios[i];

  return (
    <div className="demo">
      <div className="demo-top">
        <span className="demo-tag">Illustrative scene</span>
        <div className="tabs" role="tablist" aria-label="Safety scenarios">
          {scenarios.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={i === idx ? "is-on" : ""}
              onClick={() => {
                setI(idx);
                setVerified(false);
              }}
            >
              {s.tab}
            </button>
          ))}
        </div>
      </div>

      <svg className="scene scene--cam" viewBox="0 0 480 220" role="img" aria-label={`Camera view diagram: ${sc.event}`}>
        <rect x="0" y="0" width="480" height="220" className="v-bg" />
        <line x1="0" y1="176" x2="480" y2="176" className="s-ground" />
        <text x="14" y="22" className="s-small">● REC · {sc.place.toUpperCase()}</text>

        {sc.id === "ppe" ? (
          <>
            <Person x={150} />
            <Person x={300} helmet={false} />
            <rect x="274" y="92" width="52" height="88" className="v-box" />
            <text x="274" y="86" className="v-label">POSSIBLE: NO HELMET</text>
          </>
        ) : null}

        {sc.id === "proximity" ? (
          <>
            <rect x="250" y="120" width="130" height="44" rx="6" className="v-machine" />
            <rect x="330" y="96" width="44" height="26" rx="4" className="v-machine" />
            <circle cx="278" cy="168" r="12" className="v-machine" />
            <circle cx="352" cy="168" r="12" className="v-machine" />
            <ellipse cx="315" cy="176" rx="150" ry="26" className="v-zone" />
            <Person x={196} />
            <rect x="172" y="92" width="48" height="88" className="v-box" />
            <text x="130" y="86" className="v-label">POSSIBLE: INSIDE SAFE DISTANCE</text>
          </>
        ) : null}

        {sc.id === "conveyor" ? (
          <>
            <path d="M40 150 L440 110 L440 132 L40 172 Z" className="v-machine" />
            <path d="M60 140 L250 121 L420 96 L424 116 L250 141 L60 160 Z" className="v-belt" />
            <rect x="300" y="84" width="130" height="50" className="v-box" />
            <text x="300" y="78" className="v-label">POSSIBLE: BELT OFF CENTRE</text>
          </>
        ) : null}
      </svg>

      <div className="event" aria-live="polite">
        <dl>
          <div>
            <dt>Event</dt>
            <dd>{sc.event}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{sc.time}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{sc.place}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd className={verified ? "is-ok" : "is-warn"}>
              {verified ? "Verified by safety team, action logged" : "Waiting for safety team review"}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={() => setVerified((v) => !v)}
        >
          {verified ? "Reset event" : "Verify as safety team"}
        </button>
      </div>
      <p className="demo-foot">Drawn example. A person always checks the event.</p>
    </div>
  );
}
