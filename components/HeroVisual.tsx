import { streams } from "@/lib/site";

/**
 * Picture beside the home page heading:
 * four kinds of site data flowing into one ODIRA platform.
 * It is an illustration only and shows no figures.
 */
export default function HeroVisual() {
  return (
    <div className="hv" role="img" aria-label="Aerial, operational, machine and visual data flow into one ODIRA platform">
      <svg className="hv-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="24" y1="20" x2="50" y2="50" />
        <line x1="76" y1="20" x2="50" y2="50" />
        <line x1="24" y1="80" x2="50" y2="50" />
        <line x1="76" y1="80" x2="50" y2="50" />
      </svg>

      {streams.map((s, i) => (
        <div key={s.k} className={`hv-node hv-node--${i + 1}`}>
          <strong>{s.k} data</strong>
          <span>{s.v}</span>
        </div>
      ))}

      <div className="hv-core">
        <svg viewBox="0 0 40 34" aria-hidden="true">
          <path d="M20 4L33 17L20 30L7 17Z" fill="none" stroke="#fff" strokeWidth="7" />
        </svg>
        <span>ODIRA platform</span>
      </div>
    </div>
  );
}
