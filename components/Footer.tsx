import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";
import { socials } from "@/data/socials";

const pages = [
  ["/about", "Our Story"], ["/artists", "The Artists"], ["/services", "Services"], ["/reviews", "Reviews"],
  ["/gallery", "Gallery"], ["/policies", "Appointment Policies"], ["/contact", "Contact"], ["/book", "Book Now"],
];

export function Footer() {
  const a = business.address;
  return (
    <footer className="border-t border-white/12 bg-obsidian pb-28 pt-16 md:pb-10 lg:pt-24">
      <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr_1.1fr]">
        <Image src="/brand/emblem.svg" alt="Members Only Hair Studio emblem" width={220} height={220} unoptimized className="size-44 lg:size-56" />
        <nav aria-label="Footer" className="grid content-start gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
          {pages.map(([h, l]) => <Link key={h} href={h} className="flex min-h-11 w-fit items-center lg:min-h-9"><span className="navlink">{l}</span></Link>)}
        </nav>
        <div className="grid content-start gap-8">
          <address className="not-italic leading-relaxed">
            {a.street}, {a.suite}<br />{a.city}, {a.region} {a.postalCode}
            <a href={business.phoneHref} className="mt-3 flex min-h-11 w-fit items-center"><span className="navlink">{business.phone}</span></a>
            <a href={`mailto:${business.email}`} className="flex min-h-11 w-fit items-center"><span className="navlink">{business.email}</span></a>
          </address>
          <ul className="flex flex-wrap gap-x-7">
            {Object.values(socials).map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center"><span className="link">{s.label}</span></a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap mt-16 flex flex-col gap-3 border-t border-white/12 pt-6 text-sm text-silver sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        {business.showDeveloperCredit && <p>Designed & Developed by <a href="https://www.nexoradigital.live" target="_blank" rel="noopener noreferrer" className="link text-paper">Nexora Digital LLC</a></p>}
      </div>
    </footer>
  );
}
