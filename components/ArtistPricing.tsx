"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { activeArtists } from "@/data/artists";
import { activeServices } from "@/data/services";

const rows = activeServices
  .filter((s) => s.minimumPrice !== null)
  .map((s) => ({ s, who: activeArtists.flatMap((a) => a.prices.filter((p) => p.serviceId === s.id).map((p) => ({ a, p }))).sort((x, y) => x.p.price - y.p.price) }));

export function ArtistPricing() {
  const [open, setOpen] = useState<string | null>(rows[0].s.id);
  return (
    <div className="border-t border-white/20">
      {rows.map(({ s, who }) => {
        const on = open === s.id;
        return (
          <div key={s.id} className="border-b border-white/20">
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`p-${s.id}`} onClick={() => setOpen(on ? null : s.id)} className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-x-4 py-5 text-left">
                <span><span className="display d-3 block">{s.name}</span>{s.duration && <span className="mt-1 block font-normal text-silver">{s.duration}</span>}</span>
                <span className="display d-3 tabular-nums">{s.minimumPrice === s.maximumPrice ? `$${s.minimumPrice}` : `$${s.minimumPrice}–$${s.maximumPrice}`}</span>
                {on ? <Minus className="size-5" /> : <Plus className="size-5" />}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`p-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.1, 1] }} className="overflow-hidden">
                  <ul className="pb-3">
                    {who.map(({ a, p }) => (
                      <li key={a.id + p.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-white/10 py-3 sm:grid-cols-[1.2fr_1.6fr_auto]">
                        <Link href={`/artists/${a.slug}`} className="flex min-h-9 items-center font-semibold"><span className="navlink">{a.displayName}</span></Link>
                        <span className="order-3 col-span-2 text-silver sm:order-none sm:col-span-1">{p.name}, {p.duration}</span>
                        <span className="tabular-nums">${p.price}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/book?service=${s.category}`} className="btn btn-solid bevel mb-6">Book {s.name}</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
