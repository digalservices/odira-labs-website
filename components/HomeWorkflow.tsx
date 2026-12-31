"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { home, solutions } from "@/lib/site";

/**
 * Home page workflow: pick a division and watch its four steps light up in turn.
 * Headings and steps come from the home block in lib/site.ts.
 */
export default function HomeWorkflow() {
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const [still, setStill] = useState(false);

  // Visitors who asked for less motion see all four steps lit, with no movement
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (still) return;
    const t = window.setInterval(() => setStep((n) => (n + 1) % 4), 1700);
    return () => window.clearInterval(t);
  }, [still, tab]);

  const s = solutions[tab];
  const flow = home.workflow.flows[s.id];

  return (
    <div className="hw">
      <div className="hw-tabs" role="tablist" aria-label="Choose a division">
        {solutions.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`hw-tab-${x.id}`}
            aria-selected={i === tab}
            aria-controls="hw-panel"
            className={i === tab ? "is-on" : ""}
            onClick={() => {
              setTab(i);
              setStep(0);
            }}
          >
            <span className="hw-no">{x.no}</span>
            <span>{x.title}</span>
          </button>
        ))}
      </div>

      <div className="hw-panel" id="hw-panel" role="tabpanel" aria-labelledby={`hw-tab-${s.id}`}>
        <h3>{flow.headline}</h3>
        <ol className="hw-steps">
          {flow.steps.map((text, i) => (
            <li key={text} className={still || i <= step ? "is-on" : ""}>
              <span className="hw-dot">{String(i + 1).padStart(2, "0")}</span>
              <span className="hw-text">{text}</span>
            </li>
          ))}
        </ol>
        <div className="hw-foot">
          <Link className="btn btn--primary" href={`/solutions/${s.id}`}>
            {s.cta}
          </Link>
          <Link className="hlink" href="/workflow">
            See the connected workflow
          </Link>
        </div>
      </div>
    </div>
  );
}
