import { ArtistPricing } from "@/components/ArtistPricing";
import { BookBand } from "@/components/BookBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { ServiceMenu } from "@/components/ServiceMenu";
import { pricesAsOf } from "@/data/artists";
import { pricingNotice } from "@/data/services";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/services", title: "Services and Prices | Haircuts, Fades and Beard Trims in Reno",
  description: "Haircuts, precision fades, beard trims, hot towel service, color, and father and son haircuts in Midtown Reno. See the studio menu and each artist's prices.",
});

export default function Services() {
  return (
    <>
      <PageHead lines={["The experience", "you deserve."]}><p className="text-xl leading-relaxed text-paper/90">All of our signature services include a consultation, shampoo and conditioner, hot towel and styling using premium products, as applicable to the selected service.</p></PageHead>
      <section aria-label="Service menu" className="bg-ivory py-16 text-obsidian lg:py-24">
        <div className="wrap"><ServiceMenu /><p className="mt-12 max-w-3xl leading-relaxed"><strong>The studio&rsquo;s published reference menu.</strong> {pricingNotice}</p></div>
      </section>
      <section id="artist-pricing" className="bg-obsidian py-20 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start"><h2 className="display d-1">Explore artist pricing</h2><p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/85">Every artist sets their own prices. Open a service to compare.</p><p className="mt-4 max-w-sm text-silver">Reference prices from SQUIRE, {pricesAsOf}. Ranges cover every artist on SQUIRE, including some not named here.</p></div>
          <ArtistPricing />
        </div>
      </section>
      <BookBand title="Found your service?" />
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
    </>
  );
}
