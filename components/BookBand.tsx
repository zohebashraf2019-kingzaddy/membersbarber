import { business } from "@/data/business";
import { Button } from "./Button";
import { Monogram } from "./Monogram";
import { Reveal } from "./Reveal";

export function BookBand({ title = "Your chair is waiting.", href = "/book", label = "Book Your Experience" }: { title?: string; href?: string; label?: string }) {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 text-obsidian lg:py-28">
      <Monogram className="absolute -right-24 top-1/2 h-[150%] w-auto -translate-y-1/2 text-obsidian/[0.06]" />
      <div className="wrap relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <Reveal><h2 className="display d-1 max-w-[12ch]">{title}</h2></Reveal>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={href} variant="dark" magnetic>{label}</Button>
          <Button href={business.phoneHref} variant="line">Call {business.phone}</Button>
        </div>
      </div>
    </section>
  );
}
