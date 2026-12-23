import Image from "next/image";
import Link from "next/link";
import type { Artist } from "@/data/artists";
import { InstagramIcon } from "./Icons";
import { Monogram } from "./Monogram";

export function Portrait({ artist, sizes, priority, className = "" }: { artist: Artist; sizes: string; priority?: boolean; className?: string }) {
  return artist.portrait ? (
    <Image src={artist.portrait} alt={`${artist.displayName}, ${artist.title} in Reno`} fill sizes={sizes} preload={priority} className={`object-cover object-top ${className}`} />
  ) : (
    <div className="grid size-full place-items-center bg-charcoal"><Monogram className="h-2/5 w-auto text-silver/50" /></div>
  );
}

export function ArtistCard({ artist: a, sizes }: { artist: Artist; sizes: string }) {
  return (
    <article className="group relative">
      <div className="bevel relative aspect-[5/6] overflow-hidden bg-charcoal"><Portrait artist={a} sizes={sizes} className="mono" /></div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="display d-2"><Link href={`/artists/${a.slug}`} className="after:absolute after:inset-0">{a.displayName}</Link></h3>
          <p className="mt-2 text-silver">{a.title}</p>
          {a.rating && <p className="mt-1">{a.rating} stars from {a.reviewCount} {a.ratingSource} reviews</p>}
        </div>
        {a.instagramUrl && (
          <a href={a.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`${a.displayName} on Instagram`} className="relative z-10 -mr-2 grid size-11 shrink-0 place-items-center text-silver hover:text-paper"><InstagramIcon className="size-6" /></a>
        )}
      </div>
      <div className="relative z-10 mt-4 flex gap-6 font-medium">
        <Link href={`/artists/${a.slug}`} className="flex min-h-11 items-center" aria-label={`View ${a.displayName}'s profile`}><span className="link">View Profile</span></Link>
        <Link href={`/book?artist=${a.slug}`} className="flex min-h-11 items-center" aria-label={`Book with ${a.displayName}`}><span className="link">Book Now</span></Link>
      </div>
    </article>
  );
}
