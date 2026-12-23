"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { QrCode, RotateCcw } from "lucide-react";
import { Monogram } from "./Monogram";

/** The artist's black card. Tap it to turn it over for a QR code that opens this profile. */
export function MemberCard({ name, handle, qr, url, slug }: { name: string; handle: string | null; qr: string; url: string; slug: string }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 16 });
  const face = "absolute inset-0 overflow-hidden rounded-xl [backface-visibility:hidden]";
  return (
    <div className="w-full max-w-md">
      <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}>
        <button ref={ref} type="button" onClick={() => setFlipped(!flipped)} aria-pressed={flipped}
          aria-label={flipped ? "Turn the card back" : `Turn the card over for ${name}'s QR code`}
          className="relative block aspect-[1.586] w-full rounded-xl text-left [transform-style:preserve-3d]"
          style={{ transform: flipped ? "rotateY(180deg)" : "none", transition: reduce ? "none" : "transform .8s cubic-bezier(.2,.7,.1,1)" }}>
          <span className={`${face} border border-silver/45 bg-obsidian p-5 text-paper sm:p-7`}>
            <Monogram className="absolute -right-10 top-1/2 h-[135%] w-auto -translate-y-1/2 text-charcoal" />
            <span className="grain absolute inset-0" />
            <span className="relative flex h-full flex-col justify-between">
              <span className="flex items-start justify-between"><Monogram className="h-10 w-auto text-ivory" /><QrCode className="size-6 text-silver" strokeWidth={1.4} /></span>
              <span><span className="display block text-[clamp(1.8rem,6.5vw,2.5rem)]">{name}</span><span className="mt-2 flex justify-between text-sm text-silver"><span>Members Only Artist</span><span>{handle ?? "Midtown Reno"}</span></span></span>
            </span>
          </span>
          <span className={`${face} flex items-center gap-5 bg-ivory p-5 text-obsidian [transform:rotateY(180deg)] sm:p-7`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt={flipped ? `QR code for ${url}` : ""} className="h-full w-auto" />
            <span className="flex h-full flex-col justify-between"><RotateCcw className="size-5 self-end" strokeWidth={1.5} /><span className="serif text-xl sm:text-2xl">Scan for {name.split(" ")[0]}&rsquo;s profile and booking.</span></span>
          </span>
        </button>
      </motion.div>
      <p className="mt-4 flex flex-wrap items-center justify-between gap-x-6 text-sm text-silver">
        <span>Tap the card for a QR code to share.</span>
        <a href={qr} download={`members-only-${slug}-qr.svg`} className="flex min-h-11 items-center"><span className="link text-paper">Save QR code</span></a>
      </p>
    </div>
  );
}
