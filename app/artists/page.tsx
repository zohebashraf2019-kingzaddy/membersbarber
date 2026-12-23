import { ArtistCard } from "@/components/ArtistCard";
import { BookBand } from "@/components/BookBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { activeArtists } from "@/data/artists";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/artists", title: "Meet the Artists | Professional Barbers in Reno",
  description: "Meet the barbers of Members Only Hair Studio in Midtown Reno. See each artist's profile, services, prices and reviews, then book with the one you like.",
});

export default function Artists() {
  return (
    <>
      <PageHead lines={["Meet the", "artists."]}>
        <p className="serif text-3xl">Dedication. Expertise. Passion.</p>
        <p className="mt-4 text-lg leading-relaxed text-paper/85">At Members Only, we&rsquo;re more than barbers and stylists. We&rsquo;re artists dedicated to helping you look and feel your best.</p>
      </PageHead>
      <section aria-label="Artist directory" className="bg-obsidian pb-24 lg:pb-36">
        <div className="wrap grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
          {activeArtists.map((a) => <ArtistCard key={a.id} artist={a} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />)}
        </div>
      </section>
      <BookBand title="Not sure who to pick?" label="Help Me Choose" />
      <JsonLd data={breadcrumbSchema([{ name: "The Artists", path: "/artists" }])} />
    </>
  );
}
