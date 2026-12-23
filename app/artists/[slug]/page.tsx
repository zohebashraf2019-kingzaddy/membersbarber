import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import type { CSSProperties } from "react";
import { Portrait } from "@/components/ArtistCard";
import { BookBand } from "@/components/BookBand";
import { Button } from "@/components/Button";
import { InstagramIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { MemberCard } from "@/components/MemberCard";
import { Reveal } from "@/components/Reveal";
import { activeArtists, getArtist, instagramHandle, pricesAsOf } from "@/data/artists";
import { business } from "@/data/business";
import { gallery } from "@/data/gallery";
import { reviews } from "@/data/reviews";
import { breadcrumbSchema, pageMeta, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => activeArtists.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArtist((await params).slug);
  if (!a) return {};
  const m = pageMeta({
    path: `/artists/${a.slug}`, title: `${a.displayName}, Barber in Midtown Reno`, image: `/og/${a.slug}.jpg`,
    description: `Book ${a.displayName} at Members Only Hair Studio in Midtown Reno.${a.rating ? ` Rated ${a.rating} from ${a.reviewCount} SQUIRE reviews.` : ""}${a.prices.length ? " See services and prices." : ""}`,
  });
  return m;
}

export default async function ArtistPage({ params }: Props) {
  const a = getArtist((await params).slug);
  if (!a) notFound();
  const url = `${siteUrl}/artists/${a.slug}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#080808", light: "#e0ded3" } });
  const qr = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  const work = a.portfolio.flatMap((id) => gallery.find((g) => g.id === id) ?? []);
  const said = reviews.filter((r) => r.artist === a.slug);
  const i = activeArtists.indexOf(a);
  const others = [1, 2, 3, 4].map((n) => activeArtists[(i + n) % activeArtists.length]);
  const book = a.bookingUrl ?? business.booking.discover;
  const words = a.displayName.split(" ");

  return (
    <>
      <section className="relative overflow-hidden bg-obsidian lg:grid lg:min-h-[calc(100svh-2.75rem)] lg:grid-cols-[1fr_minmax(0,44vw)]">
        <div className="relative aspect-[5/6] w-full overflow-hidden lg:order-2 lg:aspect-auto">
          <Portrait artist={a} sizes="(min-width:1024px) 44vw, 100vw" priority className="contrast-[1.05] grayscale-[0.25]" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent lg:bg-gradient-to-r lg:from-obsidian/70 lg:via-transparent" />
        </div>
        <div className="relative z-10 -mt-28 flex flex-col justify-end px-5 pb-16 lg:mt-0 lg:pb-16 lg:pl-[max(3rem,calc((100vw-84rem)/2))] lg:pr-0 lg:pt-40">
          <h1 className="display text-[clamp(4rem,10.4vw,10.5rem)] lg:-mr-[14vw]">
            {words.map((w, n) => <span key={w} className="line" style={{ "--d": `${n * 0.1}s` } as CSSProperties}><span>{w} </span></span>)}
          </h1>
          <div className="fade lg:max-w-xl" style={{ "--d": "0.45s" } as CSSProperties}>
            <p className="mt-6 text-lg text-silver">{a.title}</p>
            {a.tagline && <p className="serif mt-2 text-3xl">{a.tagline}</p>}
            {a.rating && <p className="mt-4 text-lg"><span className="font-semibold">{a.rating} stars</span> from {a.reviewCount} {a.ratingSource} reviews</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={book} magnetic>Book With {a.firstName}</Button>
              {a.instagramUrl && <Button href={a.instagramUrl} variant="line"><InstagramIcon />View Instagram</Button>}
            </div>
            <p className="mt-5 max-w-md leading-relaxed text-silver">{a.bookingUrl ? `Opens ${a.firstName}'s own page on SQUIRE, where you check availability and confirm.` : `Opens the studio's page on SQUIRE. Choose ${a.firstName} there if listed, or call ${business.phone}.`}</p>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 lg:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            {a.biography ? <div className="grid gap-5">{a.biography.map((p) => p.startsWith("“") ? <p key={p} className="serif text-[clamp(1.9rem,3vw,2.8rem)]">{p}</p> : <p key={p} className="max-w-lg text-lg leading-relaxed text-paper/85">{p}</p>)}</div>
              : <p className="serif text-[clamp(2rem,3.6vw,3.4rem)]">{a.firstName} cuts at Members Only Hair Studio in Midtown Reno.{a.prices.length > 0 && ` Services start at $${Math.min(...a.prices.map((p) => p.price))}.`}</p>}
            {a.specialties.length > 0 && <><h2 className="display d-3 mt-10">Also offers</h2><ul className="mt-3 text-lg">{a.specialties.map((s) => <li key={s} className="border-t border-white/20 py-3 last:border-b">{s}</li>)}</ul></>}
          </div>
          <div className="flex lg:justify-end"><MemberCard name={a.displayName} handle={a.instagramUrl ? instagramHandle(a.instagramUrl) : null} qr={qr} url={url} slug={a.slug} /></div>
        </div>
      </section>

      {a.prices.length > 0 && (
        <section id="services" className="bg-ivory py-20 text-obsidian lg:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div><h2 className="display d-1">{a.firstName}&rsquo;s menu</h2><p className="mt-5 max-w-xs leading-relaxed text-obsidian/75">From SQUIRE, {pricesAsOf}. SQUIRE shows the current price when you book.</p></div>
            <div>
              <ul className="border-t-2 border-obsidian">{a.prices.map((p) => <li key={p.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-obsidian/25 py-5"><span><span className="display d-3 block">{p.name}</span><span className="mt-1 block text-obsidian/70">{p.duration}</span></span><span className="display d-2 tabular-nums">${p.price}</span></li>)}</ul>
              <Button href={book} variant="dark" className="mt-8">Check Availability</Button>
            </div>
          </div>
        </section>
      )}

      {a.film && (
        <section className="bg-obsidian py-20 lg:py-28">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <video controls preload="none" playsInline poster={a.film.poster} src={a.film.src} aria-label={a.film.title} className="mx-auto aspect-[9/16] max-h-[80vh] w-full max-w-md bg-charcoal object-cover" />
            <div><h2 className="display d-1">{a.film.title}</h2><p className="mt-5 text-lg text-silver">55 seconds, captioned. {a.film.credit}.</p></div>
          </div>
        </section>
      )}

      <section id="portfolio" className="bg-obsidian py-20 lg:py-28">
        <div className="wrap">
          {work.length > 0 ? (
            <><h2 className="display d-1">Selected work</h2><div className="mt-10 columns-2 gap-3 lg:columns-3">{work.map((g) => <Image key={g.id} src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width:1024px) 33vw, 50vw" className="mb-3 h-auto w-full" />)}</div></>
          ) : (
            <div className="flex flex-wrap items-end justify-between gap-8 border-y border-white/20 py-12"><h2 className="display d-1 max-w-[14ch]">{a.instagramUrl ? `See ${a.firstName}'s latest cuts` : "See cuts from the studio"}</h2>{a.instagramUrl ? <Button href={a.instagramUrl}><InstagramIcon />{instagramHandle(a.instagramUrl)}</Button> : <Button href="/gallery">Open the Gallery</Button>}</div>
          )}
          {said.length > 0 && <div className="mt-20 grid gap-10">{said.map((r) => <figure key={r.id}><Reveal><blockquote className="serif text-[clamp(2rem,4.6vw,4.2rem)]">“{r.quote}”</blockquote></Reveal><figcaption className="mt-4 text-lg"><span className="font-semibold">{r.name}</span> <span className="text-silver">on {r.platform}, about {a.firstName}</span></figcaption></figure>)}</div>}
        </div>
      </section>

      <section className="bg-obsidian pb-20 lg:pb-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5"><h2 className="display d-2">Explore other artists</h2><Link href="/artists" className="flex min-h-11 items-center font-medium"><span className="link">Meet All Artists</span></Link></div>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {others.map((o) => <Link key={o.id} href={`/artists/${o.slug}`} className="group"><span className="relative block aspect-[5/6] overflow-hidden"><Portrait artist={o} sizes="(min-width:1024px) 24vw, 50vw" className="mono" /></span><span className="display d-3 mt-3 block">{o.displayName}</span></Link>)}
          </div>
        </div>
      </section>
      <BookBand title={`Book with ${a.firstName}.`} href={book} label="Check Availability" />
      <JsonLd data={breadcrumbSchema([{ name: "The Artists", path: "/artists" }, { name: a.displayName, path: `/artists/${a.slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: a.displayName, jobTitle: "Barber", url, ...(a.portrait && { image: siteUrl + a.portrait }), worksFor: { "@id": `${siteUrl}/#studio` }, ...(a.instagramUrl && { sameAs: [a.instagramUrl] }) }} />
    </>
  );
}
