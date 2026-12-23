"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Scissors, Users } from "lucide-react";

const items = [{ href: "/", label: "Home", Icon: Home }, { href: "/artists", label: "Artists", Icon: Users }, { href: "/services", label: "Services", Icon: Scissors }];

export function MobileBar() {
  const path = usePathname();
  return (
    <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1fr_1.7fr] items-stretch border-t border-white/15 bg-obsidian pb-[env(safe-area-inset-bottom)] md:hidden">
      {items.map(({ href, label, Icon }) => (
        <Link key={href} href={href} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}
          className="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-silver aria-[current=page]:text-paper">
          <Icon className="size-5" strokeWidth={1.6} />{label}
        </Link>
      ))}
      <Link href="/book" className="grid place-items-center bg-ivory font-semibold text-obsidian">Book Now</Link>
    </nav>
  );
}
