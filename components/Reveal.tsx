"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Adds a one-time entrance when the element scrolls into view. `wipe` uncovers images from the top. */
export function Reveal({ children, className = "", delay = 0, wipe = false }: { children: ReactNode; className?: string; delay?: number; wipe?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style = { "--d": `${delay}s` } as CSSProperties;
  // A clipped element never counts as visible, so wipes clip an inner box and watch the outer one.
  if (wipe) return <div ref={ref} className={`wipe-watch ${className}`} style={style}><div className="wipe">{children}</div></div>;
  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}
