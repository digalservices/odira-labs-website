import Link from "next/link";
import { site, solutions } from "@/lib/site";

export default function Footer() {
  return (
      <footer className="footer">
        <div className="wrap footer-row">
          <div>
            <Link className="brand" href="/">
              <svg className="brand-mark" viewBox="0 0 40 34" aria-hidden="true">
            <path d="M20 4L33 17L20 30L7 17Z" fill="none" stroke="#0a5cd8" strokeWidth="8" />
          </svg>
          <span className="brand-name">ODIRA</span>
              <span className="brand-sub">LABS</span>
            </Link>
            <p>{site.tagline}</p>
          </div>
          <ul>
            {solutions.map((s) => (
              <li key={s.id}>
                <Link href={`/solutions/${s.id}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <Link href="/workflow">Workflow</Link>
            </li>
            <li>
              <Link href="/industries">Industries</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="wrap footer-base">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>
            Demonstrations on this website use simulated data and example
            figures.
          </p>
        </div>
      </footer>
  );
}
