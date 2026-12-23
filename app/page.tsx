import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArtistCard } from "@/components/ArtistCard";
import { BookBand } from "@/components/BookBand";
import { Button } from "@/components/Button";
import { HeroVideo } from "@/components/HeroVideo";
import { ContactDetails, Hours, MapFrame } from "@/components/LocationBlock";
import { LoopVideo } from "@/components/LoopVideo";
import { Midtown } from "@/components/Midtown";
import { Reveal } from "@/components/Reveal";
import { activeArtists } from "@/data/artists";
import { business } from "@/data/business";
import { gallery } from "@/data/gallery";
import { reviews } from "@/data/reviews";
import { activeServices, priceLabel } from "@/data/services";
import { socials } from "@/data/socials";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  absolute: true, path: "/",
  title: "Members Only Hair Studio | Luxury Barbershop in Midtown Reno, NV",
  description: "Experience premium men's grooming, precision haircuts, professional fades and beard services at Members Only Hair Studio in Midtown Reno. Meet our artists and book online.",
});

const steps = [
  ["Consultation", "Your artist asks how you wear it, how it grows and what you want to change."],
  ["Wash", "Shampoo, conditioner and a scalp massage."],
  ["The cut", "Precision work, at the pace it needs."],
  ["Hot towel and style", "Finished with premium products, as your service includes."],
];
const strip = ["slick-back-side", "neck-taper", "cape", "highlights-finish", "scissor-work", "door-monogram"].map((id) => gallery.find((g) => g.id === id)!);

export default function Home() {
  const [lead, ...others] = reviews.filter((r) => r.featured);
  return (
    <>
      <section className="grain relative isolate flex min-h-[calc(100svh-2.75rem)] flex-col justify-end overflow-hidden pb-24 pt-40 md:pb-12">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/20 md:via-obsidian/30 md:to-obsidian/0" />
        <div className="wrap relative z-10">
          <p className="fade label mb-5 text-ivory">Midtown Reno, Nevada</p>
          <h1 className="display d-hero">
            <span className="line"><span>Experience </span></span>
            <span className="line" style={{ "--d": "0.12s" } as CSSProperties}><span>The difference.</span></span>
          </h1>
          <div className="fade mt-7 flex flex-col justify-between gap-7 lg:flex-row lg:items-end" style={{ "--d": "0.55s" } as CSSProperties}>
            <p className="max-w-xl text-lg leading-relaxed text-paper/90">More than a haircut. An experience built around precision, craftsmanship and confidence. Members Only Hair Studio is Northern Nevada&rsquo;s destination for elevated men&rsquo;s grooming.</p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row"><Button href="/book" magnetic className="w-full">Book Your Experience</Button><Button href="/artists" variant="line">Meet the Artists</Button></div>
          </div>
        </div>
        <span aria-hidden="true" className="scroll-cue absolute bottom-0 left-1/2 z-10 hidden h-9 w-px bg-ivory md:block" />
      </section>

      <section aria-label="Ratings" className="border-y border-white/12 bg-obsidian">
        <div className="wrap grid gap-x-10 gap-y-5 py-7 sm:grid-cols-2 lg:grid-cols-[auto_auto_1fr] lg:items-center">
          <p className="flex items-center gap-4"><span className="display text-5xl">{business.ratings.squire.score}</span><span className="leading-snug">SQUIRE rating<br /><span className="text-silver">{business.ratings.squire.count} SQUIRE reviews</span></span></p>
          <p className="flex items-center gap-4"><span className="display text-5xl">{business.ratings.google.score}</span><span className="leading-snug">Google rating<br /><span className="text-silver">{business.ratings.google.count} Google reviews</span></span></p>
          <p className="text-silver lg:text-right">Midtown Reno, Nevada<br />Ratings as of {business.ratings.asOf}</p>
        </div>
      </section>

      <section className="bg-obsidian py-20 lg:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-8"><p className="serif text-[clamp(2.1rem,4.7vw,4.5rem)]">Grooming is more than a routine. It is an opportunity to express individuality, build confidence and experience genuine craftsmanship.</p></Reveal>
          <div className="lg:col-span-4 lg:pl-8">
            <Reveal wipe><Image src="/gallery/chair-side.jpg" alt="A cut in progress beside one of the studio's arched mirrors" width={720} height={920} sizes="(min-width:1024px) 30vw, 100vw" loading="eager" className="aspect-[4/5] w-full object-cover" /></Reveal>
            <p className="mt-6 text-lg leading-relaxed text-paper/85">We believe in quality over quantity, and in a room where every client feels welcome.</p>
            <Link href="/about" className="mt-3 inline-flex min-h-11 items-center font-medium"><span className="link">Read Our Story</span></Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-obsidian lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="display d-1">On the menu</h2><Button href="/services" variant="dark">See All Services</Button></div>
          <ul className="mt-10 border-t-2 border-obsidian">
            {activeServices.filter((s) => s.featured).map((s) => (
              <li key={s.id} className="border-b border-obsidian/25">
                <Link href={`/book?service=${s.category}`} aria-label={`Book ${s.name}, ${priceLabel(s)}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 lg:grid-cols-[1.15fr_1fr_auto] lg:gap-x-10">
                  <span className="display d-2 transition-transform duration-500 lg:group-hover:translate-x-3">{s.name}</span>
                  <span className="order-3 col-span-2 max-w-lg leading-relaxed text-obsidian/75 lg:order-none lg:col-span-1">{s.description}</span>
                  <span className="display d-2 tabular-nums">{priceLabel(s)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-obsidian/75">Studio reference prices. Each artist sets their own on SQUIRE.</p>
        </div>
      </section>

      <section className="bg-obsidian py-20 lg:py-32">
        <div className="wrap flex flex-wrap items-end justify-between gap-6"><h2 className="display d-1">Meet the artists</h2><Button href="/artists" variant="line">Meet All Artists</Button></div>
        <div className="rail mt-12 gap-4 px-5 [scroll-padding-inline:1.25rem] lg:gap-6 lg:px-[max(3rem,calc((100vw-84rem)/2))] lg:[scroll-padding-inline:max(3rem,calc((100vw-84rem)/2))]" role="region" aria-label="Featured artists" tabIndex={0}>
          {activeArtists.filter((a) => a.featured).map((a) => <div key={a.id} className="w-[78vw] max-w-[24rem] shrink-0 snap-start"><ArtistCard artist={a} sizes="(min-width:640px) 24rem, 78vw" /></div>)}
        </div>
      </section>

      <section className="bg-charcoal">
        <div className="grid lg:grid-cols-2">
          <LoopVideo name="chair" label="A client in the chair in front of a backlit arched mirror" className="aspect-[4/3] w-full object-cover object-[62%_50%] lg:aspect-auto lg:h-full" />
          <div className="px-5 py-16 lg:px-16 lg:py-28 xl:pr-[max(3rem,calc((100vw-84rem)/2))]">
            <h2 className="display d-1">The Members Only Experience</h2>
            <ol className="mt-10">
              {steps.map(([t, d], i) => <li key={t} className="grid grid-cols-[3rem_1fr] border-t border-white/20 py-5"><span className="display d-3 text-silver">{i + 1}</span><span><span className="display d-3 block">{t}</span><span className="mt-1.5 block leading-relaxed text-paper/80">{d}</span></span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <Midtown />

      <section className="bg-ivory py-20 text-obsidian lg:py-32">
        <div className="wrap">
          <figure><Reveal><blockquote className="serif text-[clamp(2.1rem,5vw,4.8rem)]">“{lead.quote}”</blockquote></Reveal><figcaption className="mt-6 text-lg font-semibold">{lead.name}</figcaption></figure>
          <div className="mt-14 grid gap-10 border-t border-obsidian/30 pt-10 md:grid-cols-3">
            {others.map((r) => <figure key={r.id}><blockquote className="text-lg leading-relaxed">“{r.quote}”</blockquote><figcaption className="mt-4"><span className="font-semibold">{r.name}</span><span className="block text-obsidian/70">{r.platform}</span></figcaption></figure>)}
          </div>
          <Link href="/reviews" className="mt-10 inline-flex min-h-11 items-center font-semibold"><span className="link">Read More Reviews</span></Link>
        </div>
      </section>

      <section className="bg-obsidian pt-20 lg:pt-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <h2 className="display d-1">The art of grooming</h2>
          <div className="flex flex-wrap gap-3"><Button href="/gallery" variant="line">Open the Gallery</Button><Button href={socials.instagram.url}>{socials.instagram.handle}</Button></div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-1 md:grid-cols-3 xl:grid-cols-6">
          {strip.map((g) => <Link key={g.id} href={`/gallery#${g.category}`} className="group relative aspect-[3/4] overflow-hidden focus-visible:outline-offset-[-4px]"><Image src={g.src} alt={g.alt} fill sizes="(min-width:1280px) 17vw, (min-width:768px) 33vw, 50vw" className="mono object-cover" /></Link>)}
        </div>
      </section>

      <section className="bg-obsidian py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr_1.2fr]">
          <div><h2 className="display d-2 mb-6">Find us</h2><ContactDetails /></div>
          <div><h2 className="display d-2 mb-5">Hours</h2><Hours /></div>
          <MapFrame className="h-80 lg:h-full" />
        </div>
      </section>
      <BookBand />
    </>
  );
}
