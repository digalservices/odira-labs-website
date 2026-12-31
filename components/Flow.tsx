import { streams } from "@/lib/site";

export default function Flow() {
  return (
    <div className="flow">
                <ul className="flow-col" aria-label="Data coming in">
                  {streams.map((s) => (
                    <li key={s.k}>
                      <strong>{s.k} data</strong>
                      <span>{s.v}</span>
                    </li>
                  ))}
                </ul>

                <div className="flow-core">
                  <p className="flow-core-name">ODIRA platform</p>
                  <p>One record of stock, assets, work and events</p>
                </div>

                <ul className="flow-col flow-col--out" aria-label="What happens next">
                  <li>
                    <strong>Alert</strong>
                    <span>Reaches the right person, on WhatsApp where supported</span>
                  </li>
                  <li>
                    <strong>Task</strong>
                    <span>Assigned with an owner and a due time</span>
                  </li>
                  <li>
                    <strong>Closure</strong>
                    <span>Recorded when the work is done</span>
                  </li>
                  <li>
                    <strong>Visibility</strong>
                    <span>Directors see KPIs and open exceptions</span>
                  </li>
                </ul>
              </div>
  );
}
