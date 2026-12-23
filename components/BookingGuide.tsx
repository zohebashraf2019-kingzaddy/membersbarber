"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { activeArtists } from "@/data/artists";
import { business } from "@/data/business";
import { activeServices, serviceCategories, type ServiceCategoryId } from "@/data/services";
import { Monogram } from "./Monogram";

/** Service, then artist, then hand-off to SQUIRE. Nothing is booked or paid for on this site. */
export function BookingGuide() {
  const q = useSearchParams();
  const [service, setService] = useState<ServiceCategoryId | null>(() => serviceCategories.find((c) => c.id === q.get("service"))?.id ?? null);
  const [slug, setSlug] = useState<string | null>(() => activeArtists.find((a) => a.slug === q.get("artist"))?.slug ?? null);
  const ids = useMemo(() => new Set(activeServices.filter((s) => s.category === service).map((s) => s.id)), [service]);
  const artist = activeArtists.find((a) => a.slug === slug) ?? null;
  const matches = artist?.prices.filter((p) => ids.has(p.serviceId)) ?? [];
  const lists = (s: string) => { const a = activeArtists.find((x) => x.slug === s)!; return !service || !a.prices.length || a.prices.some((p) => ids.has(p.serviceId)); };
  const category = serviceCategories.find((c) => c.id === service);
  const target = artist ? artist.bookingUrl ?? business.booking.discover : business.booking.primary;
  const ready = service && slug;
  const pick = "relative flex w-full text-left transition-colors duration-300 border border-white/20 hover:border-ivory aria-checked:border-ivory aria-checked:bg-ivory aria-checked:text-obsidian";

  const arrows = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=radio]")];
    const n = all[(all.indexOf(document.activeElement as HTMLButtonElement) + d + all.length) % all.length];
    n.focus(); n.click();
  };

  return (
    <div className="grid gap-16 lg:grid-cols-[1fr_22rem] lg:gap-14">
      <div className="grid gap-16">
        <section aria-labelledby="s1">
          <h2 id="s1" className="display d-2">1. Choose a service</h2>
          <div role="radiogroup" aria-labelledby="s1" onKeyDown={arrows} className="mt-6 grid gap-3 sm:grid-cols-2">
            {serviceCategories.map((c, i) => (
              <button key={c.id} type="button" role="radio" aria-checked={service === c.id} tabIndex={service === c.id || (!service && i === 0) ? 0 : -1} onClick={() => setService(c.id)} className={`${pick} group/p flex-col gap-1 p-5`}>
                <span className="display d-3">{c.name}</span><span className="opacity-80">{c.blurb}</span>
              </button>
            ))}
          </div>
        </section>
        <section aria-labelledby="s2">
          <h2 id="s2" className="display d-2">2. Choose an artist</h2>
          <div role="radiogroup" aria-labelledby="s2" onKeyDown={arrows} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button type="button" role="radio" aria-checked={slug === "any"} tabIndex={slug === "any" || !slug ? 0 : -1} onClick={() => setSlug("any")} className={`${pick} items-center gap-4 pr-4`}>
              <span className="grid size-20 shrink-0 place-items-center bg-charcoal text-ivory"><Monogram className="h-10 w-auto" /></span>
              <span><span className="display d-3 block">No preference</span><span className="text-sm opacity-80">See everyone on SQUIRE</span></span>
            </button>
            {activeArtists.map((a) => (
              <button key={a.id} type="button" role="radio" aria-checked={slug === a.slug} tabIndex={slug === a.slug ? 0 : -1} onClick={() => setSlug(a.slug)} className={`${pick} items-center gap-4 pr-4`}>
                <span className="relative grid size-20 shrink-0 place-items-center overflow-hidden bg-charcoal text-silver">
                  {a.portrait ? <Image src={a.portrait} alt="" fill sizes="80px" className="object-cover object-top grayscale" /> : <Monogram className="h-9 w-auto" />}
                </span>
                <span><span className="display d-3 block">{a.displayName}</span>
                  <span className="text-sm opacity-80">{!lists(a.slug) ? "Doesn't list this service online" : a.rating ? `${a.rating} stars, ${a.reviewCount} reviews` : a.title}</span></span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start" aria-labelledby="s3">
        <div className="bevel bg-ivory p-7 text-obsidian">
          <h2 id="s3" className="display d-2">3. Continue to SQUIRE</h2>
          <dl className="mt-6 grid gap-3 border-t border-obsidian/25 pt-5">
            <div className="flex justify-between gap-4"><dt className="text-obsidian/70">Service</dt><dd className="text-right font-semibold">{category?.name ?? "Not chosen yet"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-obsidian/70">Artist</dt><dd className="text-right font-semibold">{artist?.displayName ?? (slug === "any" ? "No preference" : "Not chosen yet")}</dd></div>
          </dl>
          {matches.length > 0 && (
            <ul className="mt-4 grid gap-2 border-t border-obsidian/25 pt-4 text-sm">
              {matches.map((m) => <li key={m.name} className="flex justify-between gap-4"><span>{m.name}, {m.duration}</span><span className="tabular-nums font-semibold">${m.price}</span></li>)}
            </ul>
          )}
          <div aria-live="polite">
            {ready && (
              <p className="mt-5 flex gap-2 text-sm leading-relaxed"><Check className="mt-0.5 size-4 shrink-0" />
                <span>{!artist ? "Pick any barber with an open time on SQUIRE."
                  : !lists(artist.slug) ? `${artist.firstName} doesn't list this service on SQUIRE. Pick another artist, or call the studio to ask.`
                  : artist.bookingUrl ? `This opens ${artist.firstName}'s own booking page.`
                  : `This opens the studio's SQUIRE page. Choose ${artist.firstName} there if listed, or call the studio.`}</span></p>
            )}
          </div>
          <a href={target} target="_blank" rel="noopener noreferrer" className="btn btn-dark bevel mt-6 w-full">{artist?.bookingUrl ? `Book with ${artist.firstName}` : "Continue to SQUIRE"}<ArrowUpRight className="size-4" /></a>
          <p className="mt-5 text-sm leading-relaxed text-obsidian/75">Times, payment and confirmation all happen on SQUIRE. Your appointment is booked once SQUIRE confirms it.</p>
        </div>
        <p className="mt-6 text-silver">Rather talk to someone? <a href={business.phoneHref} className="link text-paper">{business.phone}</a></p>
      </aside>
    </div>
  );
}
