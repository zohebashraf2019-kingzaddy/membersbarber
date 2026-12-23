"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { business } from "@/data/business";
import { socials } from "@/data/socials";
import { nav } from "@/lib/site";
import { InstagramIcon } from "./Icons";
import { Monogram } from "./Monogram";

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const items = () => [...(menu.current?.querySelectorAll<HTMLElement>("a,button") ?? [])];
    items()[0]?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const l = items();
      if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); l.at(-1)?.focus(); }
      else if (!e.shiftKey && document.activeElement === l.at(-1)) { e.preventDefault(); l[0]?.focus(); }
    };
    const wide = matchMedia("(min-width: 1280px)");
    const close = () => wide.matches && setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    const back = opener.current;
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", key); wide.removeEventListener("change", close); back?.focus(); };
  }, [open]);

  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? ("page" as const) : undefined;

  return (
    <>
      <header className={`sticky top-0 z-40 -mb-20 h-20 transition-colors duration-500 ${solid ? "bg-obsidian" : "bg-gradient-to-b from-obsidian/70 to-transparent"}`}>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <Link href="/" aria-label="Members Only Hair Studio, home" className="flex items-center gap-3">
            <Monogram className="h-11 w-auto text-ivory" />
            <span className="display text-[1.35rem] leading-[0.9]">Members Only<span className="block font-sans text-[0.62rem] font-semibold tracking-[0.36em] text-ivory/80">Hair Studio</span></span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 text-[0.95rem] font-medium xl:flex">
            {nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href)} className="navlink">{n.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/book" className="btn btn-solid bevel !hidden !min-h-11 !px-6 sm:!inline-flex">Book Now</Link>
            <button ref={opener} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label="Open menu" className="grid size-12 place-items-center xl:hidden">
              <Menu className="size-7" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div ref={menu} role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.2, 0.7, 0.1, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-obsidian">
            <Monogram className="pointer-events-none absolute -bottom-16 -right-20 h-[70vh] w-auto text-charcoal" />
            <div className="wrap relative flex h-20 shrink-0 items-center justify-between">
              <Monogram className="h-11 w-auto text-ivory" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-12 place-items-center"><X className="size-7" strokeWidth={1.5} /></button>
            </div>
            <nav aria-label="Mobile" className="wrap relative flex flex-1 flex-col justify-center py-4">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.16 + i * 0.045, duration: 0.5 }}>
                  <Link href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href)} className="display block py-1.5 text-[clamp(2.4rem,7.4vh,4.2rem)] text-paper aria-[current=page]:text-silver">{n.label}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="wrap relative grid gap-5 pb-8">
              <Link href="/book" onClick={() => setOpen(false)} className="btn btn-solid bevel w-full">Book Now</Link>
              <div className="flex items-center justify-between">
                <a href={business.phoneHref} className="flex min-h-11 items-center gap-2"><Phone className="size-4" />{business.phone}</a>
                <a href={socials.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2"><InstagramIcon />{socials.instagram.handle}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
