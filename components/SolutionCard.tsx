import Link from "next/link";
import type { Solution, SolutionId } from "@/lib/site";

/* Small line drawings for the four solution cards */
const icons: Record<SolutionId, React.ReactNode> = {
  drone: (
    <>
      <circle cx="6" cy="7" r="3.2" />
      <circle cx="26" cy="7" r="3.2" />
      <path d="M6 7h20M12 7v5h8V7M16 12v4" />
      <path d="M9 26l7-10 7 10z" />
    </>
  ),
  erp: (
    <>
      <rect x="4" y="5" width="24" height="18" />
      <path d="M4 11h24M10 23v4M22 23v4M8 27h16" />
      <path d="M9 19v-3M14 19v-5M19 19v-2M24 19v-4" />
    </>
  ),
  iot: (
    <>
      <circle cx="16" cy="16" r="5" />
      <path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8" />
    </>
  ),
  safety: (
    <>
      <path d="M2 16s5-9 14-9 14 9 14 9-5 9-14 9S2 16 2 16z" />
      <circle cx="16" cy="16" r="4.2" />
    </>
  ),
};

/**
 * One solution card. Used on the home page and the solutions page.
 * The home page passes its own short line and points.
 * Without them the card shows the text of the solution itself.
 */
export default function SolutionCard({
  s,
  short,
  points,
}: {
  s: Solution;
  short?: string;
  points?: string[];
}) {
  const list = points ?? s.items.slice(0, 3).map((it) => it.title);
  return (
    <Link className="hcard" href={`/solutions/${s.id}`}>
      <span className="hcard-top">
        <svg className="hcard-icon" viewBox="0 0 32 32" aria-hidden="true">
          {icons[s.id]}
        </svg>
        <span className="hcard-no">{s.no}</span>
      </span>
      <h3>{s.title}</h3>
      <p>{short ?? s.short}</p>
      <ul className="hcard-list">
        {list.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <span className="hcard-meta">
        {s.meta}
        <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
          <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
    </Link>
  );
}
