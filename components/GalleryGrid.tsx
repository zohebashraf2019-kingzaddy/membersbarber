"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/gallery";

const used = galleryCategories.filter((c) => gallery.some((g) => g.category === c.id));

export function GalleryGrid() {
  const [cat, setCat] = useState<GalleryCategory | "all">("all");
  const [at, setAt] = useState<number | null>(null);
  const list = gallery.filter((g) => cat === "all" || g.category === cat);
  const item = at === null ? null : list[at];
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);

  useEffect(() => {
    const read = () => { const h = location.hash.slice(1); if (used.some((c) => c.id === h)) setCat(h as GalleryCategory); };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  const step = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  const isOpen = at !== null;
  useEffect(() => {
    const d = dialog.current!;
    if (isOpen && !d.open) { d.showModal(); document.body.style.overflow = "hidden"; }
    if (!isOpen && d.open) d.close();
    if (!isOpen) document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <div className="on-dark">
      <div role="group" aria-label="Filter gallery" className="rail -mx-5 gap-2 px-5 lg:mx-0 lg:flex-wrap lg:px-0">
        {[{ id: "all" as const, name: "Everything" }, ...used].map((c) => <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.name}</button>)}
      </div>
      <motion.ul key={cat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="mt-10 columns-2 gap-3 md:columns-3 lg:gap-4 xl:columns-4">
        {list.map((g, i) => (
          <li key={g.id} className="mb-3 break-inside-avoid lg:mb-4">
            <button type="button" onClick={() => setAt(i)} aria-label={`${g.video ? "Play" : "View"}: ${g.alt}`} className="group relative block w-full overflow-hidden bg-charcoal focus-visible:outline-offset-[-4px]">
              <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw" className="mono h-auto w-full" />
              {g.video && <span className="absolute bottom-3 left-3 grid size-11 place-items-center bg-ivory text-obsidian"><Play className="size-4 fill-current" /></span>}
            </button>
          </li>
        ))}
      </motion.ul>

      <dialog ref={dialog} aria-label="Gallery viewer" onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-obsidian text-paper">
        {item && (
          <div className="flex h-full flex-col">
            <div className="flex h-16 shrink-0 items-center justify-between pl-5 pr-2">
              <span className="tabular-nums text-silver">{at! + 1} of {list.length}</span>
              <button type="button" onClick={() => setAt(null)} aria-label="Close" className="grid size-12 place-items-center"><X /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 flex items-center justify-center px-2 md:px-20">
                  {item.video ? <video src={item.video} poster={item.src} controls autoPlay playsInline className="max-h-full max-w-full" aria-label={item.alt} />
                    : <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="100vw" className="max-h-full w-auto max-w-full object-contain" />}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="grid shrink-0 grid-cols-[3rem_1fr_3rem] items-center px-2 py-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous" className="grid size-12 place-items-center"><ChevronLeft /></button>
              <p className="text-center">{item.caption ?? item.alt}</p>
              <button type="button" onClick={() => step(1)} aria-label="Next" className="grid size-12 place-items-center"><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
