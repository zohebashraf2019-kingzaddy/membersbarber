import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { business } from "@/data/business";
import { cancellationPolicy as p } from "@/data/policies";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = {
  ...pageMeta({ path: "/policies", title: "Appointment Policies", description: "How to cancel or reschedule an appointment at Members Only Hair Studio in Reno, and when a fee applies." }),
  ...(!p.ownerApproved && { robots: { index: false, follow: true } }),
};

export default function Policies() {
  return (
    <>
      <PageHead lines={["Respect the craft.", "Respect the time."]}><p className="text-xl leading-relaxed text-paper/90">{p.intro}</p></PageHead>
      <section className="bg-ivory py-20 text-obsidian lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="display d-2">Missed appointments and cancellations</h2>
          <div>
            <dl className="border-t-2 border-obsidian">{p.rules.map((r) => <div key={r.term} className="grid gap-2 border-b border-obsidian/25 py-7 sm:grid-cols-[1fr_1.6fr] sm:gap-8"><dt className="display d-3">{r.term}</dt><dd className="text-lg leading-relaxed">{r.detail}</dd></div>)}</dl>
            <p className="mt-9 max-w-xl text-lg leading-relaxed">{p.courtesy} Call <a href={business.phoneHref} className="link font-semibold">{business.phone}</a>.</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">{p.thanks}</p>
            <p className="serif mt-8 text-3xl">The Members Only Team</p>
            <div className="mt-10 flex flex-wrap gap-3"><Button href="/book" variant="dark">Book Your Next Experience</Button><Button href={business.booking.primary} variant="line">Manage Your Appointment</Button><Button href="/contact" variant="line">Contact the Studio</Button></div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: "Appointment Policies", path: "/policies" }])} />
    </>
  );
}
