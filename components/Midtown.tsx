import { announcement as a } from "@/data/announcements";
import { socials } from "@/data/socials";
import { Button } from "./Button";
import { LoopVideo } from "./LoopVideo";
import { Reveal } from "./Reveal";

export function Midtown() {
  return (
    <section id="midtown" className="bg-obsidian py-20 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5 lg:pr-6">
          <p className="label mb-6 w-fit border border-ivory px-3 py-2 text-ivory">{a.label[a.status]}</p>
          <h2 className="display d-1">{a.headline.map((l) => <span key={l} className="block">{l} </span>)}</h2>
          <div className="mt-8 grid max-w-lg gap-4 text-lg leading-relaxed text-paper/85">{a.body.map((p) => <p key={p}>{p}</p>)}</div>
          <p className="serif mt-6 text-3xl">{a.closing}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button href="/gallery#studio">Explore Our Studio</Button><Button href={socials.instagram.url} variant="line">Follow Our Journey</Button></div>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-7 lg:gap-6">
          <Reveal wipe><figure><LoopVideo name="build" label="The Midtown space under construction" className="aspect-[3/4] w-full object-cover grayscale" /><figcaption className="mt-3 text-silver">The build</figcaption></figure></Reveal>
          <Reveal wipe delay={0.15} className="mt-16 lg:mt-28"><figure><LoopVideo name="finished" label="The finished studio with arched mirrors and triangle lights" className="aspect-[3/4] w-full object-cover" /><figcaption className="mt-3 text-silver">The studio</figcaption></figure></Reveal>
        </div>
      </div>
    </section>
  );
}
