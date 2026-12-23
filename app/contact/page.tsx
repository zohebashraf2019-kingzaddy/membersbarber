import Image from "next/image";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { ContactDetails, Hours, MapFrame } from "@/components/LocationBlock";
import { PageHead } from "@/components/PageHead";
import { business } from "@/data/business";
import { breadcrumbSchema, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/contact", title: "Contact and Location | Midtown Reno Barbershop",
  description: "Find Members Only Hair Studio at 973 S. Center Street, Suite 115, in Midtown Reno. Get directions, hours, phone and email, or send a message.",
});

export default function Contact() {
  return (
    <>
      <PageHead lines={["Your next", "great haircut", "starts here."]} />
      <section aria-label="Location" className="bg-obsidian pb-20 lg:pb-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr_1.1fr]">
          <ContactDetails />
          <div><h2 className="display d-2 mb-4">Hours</h2><Hours /><p className="mt-4 text-silver">Walk-ins are accepted when a chair is open.</p></div>
          <Image src="/gallery/wall-sign.jpg" alt="Look for the Members Only sign on the brick wall" width={720} height={920} sizes="(min-width:1024px) 33vw, 100vw" preload className="aspect-[4/5] w-full object-cover" />
        </div>
      </section>
      <MapFrame className="h-[26rem] lg:h-[34rem]" />
      <section className="bg-obsidian py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div><h2 className="display d-1">Send a message</h2><p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/85">For questions, collaborations and careers. To get an appointment, booking online is quicker.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button href="/book">Book Appointment</Button><Button href={`mailto:${business.email}`} variant="line">Email the Studio</Button></div></div>
          <div className="relative"><ContactForm /></div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
    </>
  );
}
