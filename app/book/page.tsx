import { Suspense } from "react";
import { BookingGuide } from "@/components/BookingGuide";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { business } from "@/data/business";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/book", title: "Book an Appointment | Barbers in Midtown Reno",
  description: "Choose a service and an artist at Members Only Hair Studio in Midtown Reno, then pick your time on SQUIRE.",
});

export default function Book() {
  return (
    <>
      <PageHead lines={["Book your", "experience."]}><p className="text-xl leading-relaxed text-paper/90">Pick a service and an artist, then choose your time on SQUIRE. Already know what you want? <a href={business.booking.primary} target="_blank" rel="noopener noreferrer" className="link">Go straight to SQUIRE</a>.</p></PageHead>
      <section aria-label="Booking guide" className="bg-obsidian pb-24 lg:pb-36"><div className="wrap"><Suspense fallback={<div className="min-h-[60rem]" />}><BookingGuide /></Suspense></div></section>
      <JsonLd data={breadcrumbSchema([{ name: "Book", path: "/book" }])} />
    </>
  );
}
