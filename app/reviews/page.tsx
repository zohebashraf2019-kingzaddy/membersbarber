import { BookBand } from "@/components/BookBand";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { ReviewWall } from "@/components/ReviewWall";
import { business } from "@/data/business";
import { socials } from "@/data/socials";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/reviews", title: "Reviews | What Reno Says About Members Only",
  description: "Read client reviews of Members Only Hair Studio and its barbers in Midtown Reno, from Google and SQUIRE.",
});

const cards = [
  { name: "Google", ...business.ratings.google, url: socials.google.url, cta: "Read Google Reviews" },
  { name: "SQUIRE", ...business.ratings.squire, url: socials.squire.url, cta: "Explore SQUIRE Reviews" },
];

export default function Reviews() {
  return (
    <>
      <PageHead lines={["The community", "speaks."]}><p className="text-xl leading-relaxed text-paper/90">Great haircuts bring people through our doors. Genuine relationships keep them coming back.</p></PageHead>
      <section aria-label="Ratings by platform" className="grid md:grid-cols-2">
        {cards.map((c, i) => (
          <div key={c.name} className={`px-5 py-14 lg:px-12 lg:py-20 ${i ? "bg-charcoal" : "bg-ivory text-obsidian"}`}>
            <div className="mx-auto max-w-lg"><h2 className="text-xl font-semibold">{c.name}</h2><p className="display mt-3 text-[clamp(6rem,13vw,11rem)]">{c.score}<span className="text-[0.4em] opacity-60">/5</span></p><p className="mt-3 text-lg">Based on {c.count} reviews, as of {business.ratings.asOf}.</p><Button href={c.url} variant={i ? "solid" : "dark"} className="mt-7">{c.cta}</Button></div>
          </div>
        ))}
      </section>
      <section aria-label="Client reviews" className="bg-obsidian py-20 lg:py-28"><div className="wrap"><ReviewWall />
        <div className="mt-14 flex flex-wrap items-center justify-between gap-8"><h2 className="display d-2">Been in the chair?</h2><div className="flex flex-wrap gap-3"><Button href={socials.google.url}>Share Your Experience</Button><Button href={socials.yelp.url} variant="line">Find Us on Yelp</Button></div></div>
      </div></section>
      <BookBand />
      <JsonLd data={breadcrumbSchema([{ name: "Reviews", path: "/reviews" }])} />
    </>
  );
}
