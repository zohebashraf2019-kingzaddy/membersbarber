"use client";
import { useEffect, useRef } from "react";

/** Silent looping clip. Loads and plays only while on screen, and stays a still image with reduced motion. */
export function LoopVideo({ name, label, className = "" }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: "120px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} poster={`/video/${name}.jpg`} src={`/video/${name}.mp4`} muted loop playsInline preload="none" aria-label={label} />
  );
}
