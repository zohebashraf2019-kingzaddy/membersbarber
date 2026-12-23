"use client";
import Link from "next/link";
import { useState } from "react";
import { getArtist } from "@/data/artists";
import { reviews } from "@/data/reviews";

const platforms = [...new Set(reviews.map((r) => r.platform))];
const named = [...new Set(reviews.flatMap((r) => (r.artist && getArtist(r.artist) ? [r.artist] : [])))];

export function ReviewWall() {
  const [platform, setPlatform] = useState("all");
  const [artist, setArtist] = useState("all");
  const list = reviews.filter((r) => (platform === "all" || r.platform === platform) && (artist === "all" || r.artist === artist));
  return (
    <div className="on-dark">
      <div className="flex flex-wrap items-end gap-x-10 gap-y-6">
        <div role="group" aria-label="Filter by platform" className="rail -mx-5 max-w-[100vw] gap-2 px-5 lg:mx-0 lg:px-0">
          {["all", ...platforms].map((p) => <button key={p} type="button" className="chip" aria-pressed={platform === p} onClick={() => setPlatform(p)}>{p === "all" ? "All reviews" : p}</button>)}
        </div>
        <label className="flex items-center gap-3">Artist
          <select className="field !w-auto !min-h-11 !py-2" value={artist} onChange={(e) => setArtist(e.target.value)}>
            <option value="all">Everyone</option>
            {named.map((s) => <option key={s} value={s}>{getArtist(s)!.displayName}</option>)}
          </select>
        </label>
      </div>
      <p className="sr-only" aria-live="polite">{list.length} reviews shown</p>
      <div className="mt-12 border-t border-white/20">
        {list.length === 0 && (
          <p className="py-12 text-lg">No reviews match both filters. <button type="button" className="link" onClick={() => { setPlatform("all"); setArtist("all"); }}>Show all reviews</button></p>
        )}
        {list.map((r) => {
          const a = r.artist ? getArtist(r.artist) : null;
          return (
            <figure key={r.id} className="grid gap-5 border-b border-white/20 py-9 lg:grid-cols-[2fr_1fr] lg:gap-16 lg:py-12">
              <blockquote className="serif text-[clamp(1.75rem,3.2vw,3rem)]">“{r.quote}”</blockquote>
              <figcaption className="lg:text-right"><span className="block font-semibold">{r.name}</span><span className="text-silver">{r.platform}</span>
                {a && <Link href={`/artists/${a.slug}`} className="mt-1 flex min-h-11 items-center lg:justify-end"><span className="link">Cut by {a.displayName}</span></Link>}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
