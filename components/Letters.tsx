"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef } from "react";

type Props = {
  /** Which heading tag to use */
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  children: React.ReactNode;
};

type Kids = { children?: React.ReactNode };

/** Reads the plain words of the heading (used for screen readers). */
function plainText(node: React.ReactNode): string {
  let out = "";
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") out += String(child);
    else if (isValidElement<Kids>(child)) out += plainText(child.props.children);
  });
  return out;
}

/** Wraps every letter in its own small box so it can be animated. */
function split(node: React.ReactNode, count: { n: number }): React.ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child)
        .split(/(\s+)/)
        .map((part, k) => {
          if (part === "") return null;
          if (part.trim() === "") return " ";
          return (
            <span className="lt-w" key={k}>
              {Array.from(part).map((ch, j) => (
                <span className="lt-c" key={j} style={{ "--i": count.n++ } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          );
        });
    }
    if (isValidElement<Kids>(child)) {
      return cloneElement(child, undefined, split(child.props.children, count));
    }
    return child;
  });
}

/**
 * A heading whose letters come in one by one,
 * the first time it scrolls into view.
 */
export default function Letters({ as: Tag = "h2", className = "", id, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const count = { n: 0 };
  const letters = split(children, count);
  // Long headings type faster, so every heading finishes in about one second
  const step = Math.min(30, Math.round(900 / Math.max(count.n, 1)));

  return (
    <Tag
      ref={ref}
      id={id}
      className={`lt ${className}`}
      aria-label={plainText(children).replace(/\s+/g, " ").trim()}
      style={{ "--step": `${step}ms` } as React.CSSProperties}
    >
      <span aria-hidden="true">{letters}</span>
    </Tag>
  );
}
