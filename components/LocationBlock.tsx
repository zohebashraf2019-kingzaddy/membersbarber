import { business, } from "@/data/business";
import { socials } from "@/data/socials";
import { hour } from "@/lib/site";
import { Button } from "./Button";

export function Hours() {
  return (
    <table className="w-full max-w-md">
      <caption className="sr-only">Business hours</caption>
      <tbody>
        {business.hours.map((h) => (
          <tr key={h.day} className="border-b border-white/15"><th scope="row" className="py-2.5 text-left font-medium">{h.day}</th>
            <td className={`py-2.5 text-right tabular-nums ${h.opens ? "" : "text-silver"}`}>{h.opens && h.closes ? `${hour(h.opens)} to ${hour(h.closes)}` : "Closed"}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export function MapFrame({ className = "" }: { className?: string }) {
  return <iframe title={`Map to ${business.name}`} src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className={`w-full border-0 bg-charcoal grayscale invert-[0.92] contrast-[0.9] ${className}`} />;
}

export function ContactDetails() {
  const a = business.address;
  return (
    <div>
      <address className="serif text-3xl not-italic lg:text-4xl">{a.street}<br />{a.suite}<br />{a.city}, {a.region} {a.postalCode}</address>
      <div className="mt-6 grid text-lg">
        <a href={business.phoneHref} className="flex min-h-11 w-fit items-center"><span className="link">{business.phone}</span></a>
        <a href={`mailto:${business.email}`} className="flex min-h-11 w-fit items-center"><span className="link">{business.email}</span></a>
        <a href={socials.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 w-fit items-center"><span className="link">{socials.instagram.handle}</span></a>
      </div>
      <div className="mt-8 flex flex-wrap gap-3"><Button href={business.directionsUrl}>Get Directions</Button><Button href={business.phoneHref} variant="line">Call the Studio</Button></div>
    </div>
  );
}
