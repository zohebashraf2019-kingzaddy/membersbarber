"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

type Props = { href: string; children: ReactNode; variant?: "solid" | "dark" | "line"; className?: string; magnetic?: boolean };

/** Link styled as a button. Outside links open in a new tab. `magnetic` leans toward the cursor on desktop. */
export function Button({ href, children, variant = "solid", className = "", magnetic = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const cls = `btn btn-${variant} ${variant === "line" ? "" : "bevel"} ${className}`;
  const external = href.startsWith("http");
  const link = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}<span className="sr-only"> (opens in a new tab)</span></a>
  ) : /^(tel|mailto):/.test(href) ? (
    <a href={href} className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
  if (!magnetic) return link;
  return (
    <motion.span
      ref={ref} style={{ x, y }} className="inline-flex"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.16);
        y.set((e.clientY - r.top - r.height / 2) * 0.24);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {link}
    </motion.span>
  );
}
