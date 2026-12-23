"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Three-panel studio film on wide screens, single panel on phones. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSrc(matchMedia("(max-width: 767px)").matches ? "/video/hero-mobile.mp4" : "/video/hero.mp4");
  }, []);
  useEffect(() => { if (src && ref.current) { ref.current.muted = true; ref.current.play().catch(() => {}); } }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (!src) setSrc(matchMedia("(max-width: 767px)").matches ? "/video/hero-mobile.mp4" : "/video/hero.mp4");
    else if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <picture>
        <source media="(max-width: 767px)" srcSet="/video/hero-mobile.jpg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/video/hero.jpg" alt="Barbers at work inside Members Only Hair Studio" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      </picture>
      <video ref={ref} src={src} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${src ? "opacity-100" : "opacity-0"}`} />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause background film" : "Play background film"}
        className="absolute right-5 top-24 z-20 grid size-11 place-items-center text-paper/80 hover:text-paper lg:right-12 lg:top-28">
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </>
  );
}
