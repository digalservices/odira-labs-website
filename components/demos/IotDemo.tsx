"use client";

import { useEffect, useMemo, useState } from "react";

type Asset = {
  id: string;
  name: string;
  metric: string;
  unit: string;
  base: number;
  limit: number;
  max: number;
  x: number;
  y: number;
};

// Simulated assets on a small crushing and screening plant
const assets: Asset[] = [
  { id: "motor", name: "Crusher drive motor", metric: "Winding temperature", unit: "°C", base: 62, limit: 85, max: 110, x: 150, y: 150 },
  { id: "bearing", name: "Crusher bearing (drive end)", metric: "Vibration", unit: "mm/s", base: 2.4, limit: 4.5, max: 8, x: 196, y: 96 },
  { id: "screen", name: "Screen exciter bearing", metric: "Vibration", unit: "mm/s", base: 3.1, limit: 6, max: 10, x: 318, y: 112 },
  { id: "conveyor", name: "Conveyor head pulley motor", metric: "Motor current", unit: "A", base: 41, limit: 55, max: 70, x: 428, y: 82 },
];

const POINTS = 28;
const W = 440;
const H = 130;

function series(a: Asset, abnormal: boolean) {
  return Array.from({ length: POINTS }, (_, i) => {
    const wobble = (Math.sin(i * 1.7) + Math.sin(i * 0.6 + 1)) * a.base * 0.025;
    let v = a.base + wobble;
    if (abnormal && i > 14) {
      const t = (i - 14) / (POINTS - 15);
      v += (a.limit * 1.22 - a.base) * t * t;
    }
    return v;
  });
}

const flow = [
  "Reading crosses the review limit",
  "WhatsApp alert reaches the engineer",
  "Inspection work order is created",
  "Director sees the open item and its closure",
];

export default function IotDemo() {
  const [sel, setSel] = useState("bearing");
  const [abnormal, setAbnormal] = useState(false);
  const [done, setDone] = useState(0);

  const asset = assets.find((a) => a.id === sel)!;
  const data = useMemo(() => series(asset, abnormal), [asset, abnormal]);
  const y = (v: number) => H - (v / asset.max) * H;
  const line = data.map((v, i) => `${(i / (POINTS - 1)) * W},${y(v).toFixed(1)}`).join(" ");
  const last = data[data.length - 1];
  const fmt = (v: number) => (asset.unit === "mm/s" ? v.toFixed(1) : Math.round(v).toString());

  // Walks through the four follow-up steps one by one
  useEffect(() => {
    if (!abnormal) {
      setDone(0);
      return;
    }
    setDone(1);
    const timers = [1, 2, 3].map((n) => setTimeout(() => setDone(n + 1), n * 1100));
    return () => timers.forEach(clearTimeout);
  }, [abnormal, sel]);

  return (
    <div className="demo">
      <div className="demo-top">
        <span className="demo-tag">Simulated readings</span>
        <p className="demo-ask">Pick a machine, then simulate a fault</p>
      </div>

      <div className="plant">
        <svg viewBox="0 0 480 190" aria-hidden="true">
          <line x1="16" y1="176" x2="464" y2="176" className="s-ground" />
          {/* feeder */}
          <path d="M40 60 H120 L104 100 H56 Z" className="p-shape" />
          <text x="80" y="52" className="s-small" textAnchor="middle">FEEDER</text>
          {/* crusher */}
          <path d="M150 80 H240 L222 140 H168 Z" className="p-shape" />
          <rect x="130" y="140" width="40" height="22" rx="3" className="p-shape" />
          <text x="195" y="72" className="s-small" textAnchor="middle">CRUSHER</text>
          {/* screen */}
          <path d="M270 96 L370 118 L366 134 L266 112 Z" className="p-shape" />
          <text x="320" y="88" className="s-small" textAnchor="middle">SCREEN</text>
          {/* conveyor */}
          <path d="M330 160 L436 78" className="p-belt" />
          <circle cx="330" cy="160" r="7" className="p-shape" />
          <circle cx="436" cy="78" r="7" className="p-shape" />
          <text x="420" y="60" className="s-small" textAnchor="middle">CONVEYOR</text>
          {/* links */}
          <path d="M104 100 L160 86 M222 140 L270 108 M366 134 L360 140" className="p-link" />
        </svg>

        {assets.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`hot${sel === a.id ? " is-on" : ""}${sel === a.id && abnormal ? " is-alert" : ""}`}
            style={{ left: `${(a.x / 480) * 100}%`, top: `${(a.y / 190) * 100}%` }}
            aria-label={`Select ${a.name}`}
            aria-pressed={sel === a.id}
            onClick={() => {
              setSel(a.id);
              setAbnormal(false);
            }}
          >
            <span />
          </button>
        ))}
      </div>

      <div className="trend" aria-live="polite">
        <div className="trend-head">
          <div>
            <h4>{asset.name}</h4>
            <p>
              {asset.metric} · review limit {fmt(asset.limit)} {asset.unit}
            </p>
          </div>
          <p className={`trend-now${last > asset.limit ? " is-warn" : ""}`}>
            {fmt(last)} <small>{asset.unit}</small>
          </p>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="trend-chart" role="img" aria-label={`${asset.metric} trend for ${asset.name}`}>
          <line x1="0" x2={W} y1={y(asset.limit)} y2={y(asset.limit)} className="t-limit" />
          <polyline points={line} className={`t-line${last > asset.limit ? " is-warn" : ""}`} />
        </svg>

        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={() => setAbnormal((v) => !v)}
        >
          {abnormal ? "Reset to normal" : "Simulate abnormal condition"}
        </button>
      </div>

      <ol className={`follow${abnormal ? " is-live" : ""}`}>
        {flow.map((f, i) => (
          <li key={f} className={done > i ? "is-done" : ""}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {f}
          </li>
        ))}
      </ol>
      <p className="demo-foot">Simulated data. It does not predict a real failure.</p>
    </div>
  );
}
