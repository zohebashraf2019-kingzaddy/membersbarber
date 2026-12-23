import Link from "next/link";
import { announcement } from "@/data/announcements";

export function AnnouncementBar() {
  if (!announcement.enabled) return null;
  return (
    <Link href="/#midtown" className="relative z-50 flex min-h-11 items-center justify-center bg-ivory px-4 py-2 text-center text-sm font-semibold text-obsidian hover:bg-paper">
      {announcement.bar[announcement.status]}
    </Link>
  );
}
