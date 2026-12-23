import { BookBand } from "@/components/BookBand";
import { Button } from "@/components/Button";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { socials } from "@/data/socials";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/gallery", title: "Gallery | Precision Fades and Haircuts in Reno",
  description: "Fades, haircuts, beard work, color and the studio itself. Photos and reels from Members Only Hair Studio in Midtown Reno.",
});

export default function Gallery() {
  return (
    <>
      <PageHead lines={["The art of", "grooming."]} />
      <section aria-label="Gallery" className="bg-obsidian pb-20 lg:pb-28"><div className="wrap"><GalleryGrid /></div></section>
      <section className="border-t border-white/12 bg-obsidian py-20"><div className="wrap flex flex-wrap items-end justify-between gap-8"><h2 className="display d-1">Follow the culture</h2><Button href={socials.instagram.url}>{socials.instagram.handle}</Button></div></section>
      <BookBand />
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />
    </>
  );
}
