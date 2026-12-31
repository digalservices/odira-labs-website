"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, solutions } from "@/lib/site";

const hrefFor = (id: string) => (id === "home" ? "/" : `/${id}`);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Solid bar after the visitor scrolls a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // New page: close the mobile menu and drop focus so the dropdown closes
  useEffect(() => {
    setOpen(false);
    (document.activeElement as HTMLElement | null)?.blur();
  }, [pathname]);

  // Mobile menu: lock page scroll, close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (id: string) =>
    id === "solutions" ? pathname.startsWith("/solutions") : pathname === hrefFor(id);

  return (
    <nav
      className={`nav${scrolled || open ? " nav--solid" : ""}`}
      aria-label="Main"
    >
      <div className="wrap nav-row">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <svg className="brand-mark" viewBox="0 0 40 34" aria-hidden="true">
            <path d="M20 4L33 17L20 30L7 17Z" fill="none" stroke="#0a5cd8" strokeWidth="8" />
          </svg>
          <span className="brand-name">ODIRA</span>
          <span className="brand-sub">LABS</span>
        </Link>

        <ul className="nav-links">
          {nav.map((item) =>
            item.id === "solutions" ? (
              <li key={item.id} className="has-menu">
                <Link
                  href="/solutions"
                  className={isActive(item.id) ? "is-active" : ""}
                  aria-haspopup="true"
                >
                  {item.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </Link>
                <div className="mega">
                  <p className="mega-head">Four divisions, one connected operation</p>
                  <ul className="mega-grid">
                    {solutions.map((s) => (
                      <li key={s.id}>
                        <Link href={`/solutions/${s.id}`}>
                          <span className="mega-no">{s.no}</span>
                          <span className="mega-text">
                            <strong>{s.title}</strong>
                            <span>{s.short}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="mega-all" href="/solutions">
                    See all solutions
                    <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
                      <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </Link>
                </div>
              </li>
            ) : (
              <li key={item.id}>
                <Link
                  href={hrefFor(item.id)}
                  className={isActive(item.id) ? "is-active" : ""}
                  aria-current={isActive(item.id) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <Link className="btn btn--primary nav-cta" href="/contact">
          Book a Demo
          <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
            <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Link>

        <button
          type="button"
          className={`burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`drawer${open ? " is-open" : ""}`} hidden={!open}>
        <ul>
          {nav.map((item) => (
            <li key={item.id}>
              <Link href={hrefFor(item.id)} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
              {item.id === "solutions" ? (
                <ul className="drawer-sub">
                  {solutions.map((s) => (
                    <li key={s.id}>
                      <Link href={`/solutions/${s.id}`} onClick={() => setOpen(false)}>
                        <span className="menu-no">{s.no}</span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
        <Link className="btn btn--primary" href="/contact" onClick={() => setOpen(false)}>
          Book a Demo
        </Link>
      </div>
    </nav>
  );
}
