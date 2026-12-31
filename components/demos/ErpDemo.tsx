"use client";

import { useState } from "react";

const roles = [
  {
    name: "Operator",
    view: "Shift entry",
    tiles: [
      { k: "Shift A update", v: "Submitted" },
      { k: "Crusher 2 run hours", v: "7.5 h" },
      { k: "Stoppages logged", v: "1" },
    ],
    chat: "Shift A update received. Crusher 2: 7.5 h run, 1 stoppage logged.",
    reply: "OK",
  },
  {
    name: "Maintenance Engineer",
    view: "Work orders",
    tiles: [
      { k: "Open work orders", v: "4" },
      { k: "Due today", v: "2" },
      { k: "Waiting for spares", v: "1" },
    ],
    chat: "New work order: Crusher 2, check drive-end bearing. Reply DONE when closed.",
    reply: "DONE",
  },
  {
    name: "Store In-charge",
    view: "Stores and dispatch",
    tiles: [
      { k: "Material requests", v: "3" },
      { k: "Items below reorder level", v: "5" },
      { k: "Dispatch trips today", v: "12" },
    ],
    chat: "Material request: 1 bearing for Crusher 2. Reply APPROVE to issue.",
    reply: "APPROVE",
  },
  {
    name: "Director",
    view: "Control panel",
    tiles: [
      { k: "Production vs plan", v: "92%" },
      { k: "Open exceptions", v: "3" },
      { k: "Approvals waiting", v: "2" },
    ],
    chat: "Daily summary: production at 92% of plan, 3 exceptions open, 2 approvals waiting.",
    reply: "Show exceptions",
  },
];

export default function ErpDemo() {
  const [i, setI] = useState(0);
  const role = roles[i];

  return (
    <div className="demo">
      <div className="demo-top">
        <span className="demo-tag">Illustrative screens</span>
        <p className="demo-ask">Choose a role to see its view</p>
      </div>

      <div className="tabs tabs--wrap" role="tablist" aria-label="ERP roles">
        {roles.map((r, idx) => (
          <button
            key={r.name}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={i === idx ? "is-on" : ""}
            onClick={() => setI(idx)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="erp" aria-live="polite">
        <div className="erp-dash" key={`d${i}`}>
          <p className="erp-bar">
            <span className="erp-dot" />
            ERP · {role.view}
          </p>
          <ul>
            {role.tiles.map((t) => (
              <li key={t.k}>
                <span>{t.k}</span>
                <strong>{t.v}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="chat" key={`c${i}`}>
          <p className="chat-bar">WhatsApp · ERP updates</p>
          <p className="bubble bubble--in">{role.chat}</p>
          <p className="bubble bubble--out">{role.reply}</p>
        </div>
      </div>
      <p className="demo-foot">Example figures only. The live ERP is shown in a demo.</p>
    </div>
  );
}
