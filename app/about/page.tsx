import Image from "next/image";
import { BookBand } from "@/components/BookBand";
import { JsonLd } from "@/components/JsonLd";
import { LoopVideo } from "@/components/LoopVideo";
import { PageHead } from "@/components/PageHead";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/about", title: "Our Story | Men's Hair Studio in Midtown Reno",
  description: "Quality over quantity. Meet the men's hair studio in Midtown Reno built on precision, personal service and a room where every client feels welcome.",
});

const sections = [
  { title: "Our philosophy", img: "/gallery/scissor-over-comb.jpg", alt: "Scissor over comb work on a client", text: ["Our commitment goes beyond the traditional haircut. We focus on precision, personalized service and creating an environment where every client feels welcome.", "Every appointment is an opportunity to deliver an experience worth remembering."] },
  { title: "Our craft", img: "/gallery/scissor-work.jpg", alt: "Hands sectioning and cutting dark hair with scissors", text: ["Cuts, fades, beards and hot towel work, each one planned with you before the clippers come out. Our artists bring skill, passion and precision to every service.", "Whether you are here for a quick clean up or a full transformation, you get the same attention."] },
  { title: "Our community", img: "/gallery/mirror-reveal.jpg", alt: "A client checks his finished cut while his barber smiles", text: ["Walk-ins are accepted when a chair is open. Kids are welcome, and drinks are on offer while you wait.", "Clients refer their friends, bring their sons, and come back. That is what keeps this studio going."] },
];

export default function About() {
  return (
    <>
      <PageHead lines={["Quality over", "quantity."]}><p className="text-xl leading-relaxed text-paper/90">At Members Only Hair Studio, we believe grooming is more than a routine. It is an opportunity to express individuality, build confidence and experience genuine craftsmanship.</p></PageHead>
      <div className="grid grid-cols-3 gap-1 bg-obsidian">
        {[["cape", "A barber shaking out a cape"], ["chair-side", "A cut in progress by an arched mirror"], ["crown-detail", "A barber detailing the crown"]].map(([s, a], i) => (
          <Reveal key={s} wipe delay={i * 0.12}><div className="relative aspect-[3/4]"><Image src={`/gallery/${s}.jpg`} alt={a} fill sizes="34vw" preload={i < 2} className="object-cover grayscale" /></div></Reveal>
        ))}
      </div>
      {sections.map((s, i) => (
        <section key={s.title} className={i % 2 ? "bg-ivory text-obsidian" : "bg-obsidian"}>
          <div className="grid lg:grid-cols-2">
            <div className={`relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[44rem] ${i % 2 ? "lg:order-2" : ""}`}><Parallax><Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></Parallax></div>
            <div className="flex flex-col justify-center px-5 py-16 lg:px-20 lg:py-28"><h2 className="display d-1">{s.title}</h2><div className="mt-7 grid max-w-lg gap-4 text-lg leading-relaxed">{s.text.map((t) => <p key={t}>{t}</p>)}</div></div>
          </div>
        </section>
      ))}
      <section className="bg-charcoal py-24 lg:py-40"><div className="wrap"><Reveal><p className="display text-[clamp(3.2rem,10.6vw,10.5rem)]">We don&rsquo;t just cut hair. We craft confidence.</p></Reveal></div></section>
      <section className="bg-obsidian py-20 lg:py-32">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <LoopVideo name="detail" label="Close view of a trimmer finishing a fade" className="aspect-[3/2] w-full object-cover" />
          <div><h2 className="display d-1">The Members Only Experience</h2><p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/85">A consultation, a wash, the cut, a hot towel and a finish with premium products, as your service includes. You leave knowing how to wear it tomorrow.</p><div className="mt-8"><Button href="/services" variant="line">See the Services</Button></div></div>
        </div>
      </section>
      <section className="bg-obsidian pb-20 lg:pb-32">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="order-2 lg:order-1"><h2 className="display d-1">Our Midtown studio</h2><p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/85">Plaster walls, a marbled floor, arched mirrors and triangle lights, behind a painted brick wall in Midtown Reno. We built it out from an empty shell to give our clients and our team more room.</p><div className="mt-8 flex flex-wrap gap-3"><Button href="/gallery#studio">See the Studio</Button><Button href="/contact" variant="line">Plan Your Visit</Button></div></div>
          <div className="order-1 grid grid-cols-2 gap-1 lg:order-2"><Image src="/gallery/wall-sign.jpg" alt="Members Only sign on the brick exterior" width={720} height={920} sizes="(min-width:1024px) 28vw, 50vw" /><Image src="/gallery/studio-floor.jpg" alt="The studio floor with triangle lights" width={720} height={920} sizes="(min-width:1024px) 28vw, 50vw" /></div>
        </div>
      </section>
      <BookBand />
      <JsonLd data={breadcrumbSchema([{ name: "Our Story", path: "/about" }])} />
    </>
  );
}
