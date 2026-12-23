"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { activeServices, priceLabel, serviceCategories, type ServiceCategoryId } from "@/data/services";

export function ServiceMenu() {
  const [cat, setCat] = useState<ServiceCategoryId | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const groups = serviceCategories.filter((c) => cat === "all" || c.id === cat);
  return (
    <div className="on-ivory">
      <div role="group" aria-label="Filter services" className="rail -mx-5 gap-2 px-5 lg:mx-0 lg:flex-wrap lg:px-0">
        {[{ id: "all" as const, name: "All" }, ...serviceCategories].map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setOpen(null); }}>{c.name}</button>
        ))}
      </div>
      <div className="mt-12 grid gap-16">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="display d-2">{g.name}</h2>
              <p className="mt-3 max-w-xs text-obsidian/75">{g.blurb}</p>
              <Link href={`/book?service=${g.id}`} className="mt-3 inline-flex min-h-11 items-center font-semibold"><span className="link">Book {g.name}</span></Link>
            </div>
            <ul className="border-t-2 border-obsidian">
              {activeServices.filter((s) => s.category === g.id).map((s) => {
                const on = open === s.id;
                return (
                  <li key={s.id} className="border-b border-obsidian/25">
                    <h3>
                      <button type="button" aria-expanded={on} aria-controls={`d-${s.id}`} onClick={() => setOpen(on ? null : s.id)} className="grid w-full grid-cols-[1fr_auto_auto] items-start gap-x-4 py-6 text-left">
                        <span><span className="display d-3 block">{s.name}</span><span className="mt-2 block max-w-xl font-normal leading-relaxed text-obsidian/75">{s.description}</span></span>
                        <span className="display d-2 tabular-nums">{priceLabel(s)}</span>
                        {on ? <Minus className="mt-1.5 size-5" /> : <Plus className="mt-1.5 size-5" />}
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div id={`d-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.1, 1] }} className="overflow-hidden">
                          <div className="flex flex-wrap items-end justify-between gap-6 pb-7">
                            <div className="max-w-md leading-relaxed">
                              <p>{s.details}</p>
                              {s.duration && <p className="mt-2 font-semibold">About {s.duration.replace("min", "minutes").replace("hr", "hours")}</p>}
                            </div>
                            <Link href={`/book?service=${s.category}`} className="btn btn-dark bevel">Book Service</Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
