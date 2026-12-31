"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Two small helpers shown on every page:
 * - a thin blue line at the top that fills as the visitor scrolls
 * - a "back to top" button at the bottom right
 */
export default function PageExtras() {
  const bar = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const done = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${done})`;
      setShow(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true">
        <span ref={bar} />
      </div>
      <button
        type="button"
        className={`totop${show ? " is-on" : ""}`}
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
          <path d="M7 15V2M1.5 7.5L7 2l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
    </>
  );
}
