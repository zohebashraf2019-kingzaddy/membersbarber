import type { Metadata } from "next";
import { business } from "@/data/business";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://www.membersonlyhairstudio.com"
).replace(/\/$/, "");

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/artists", label: "The Artists" },
  { href: "/services", label: "Services" },
  { href: "/reviews", label: "Reviews" },
  { href: "/gallery", label: "Gallery" },
  { href: "/policies", label: "Policies" },
  { href: "/contact", label: "Contact" },
];

export function pageMeta(o: { title: string; description: string; path: string; image?: string; absolute?: boolean }): Metadata {
  const title = o.absolute ? o.title : `${o.title} | ${business.name}`;
  const image = o.image ?? "/og/default.jpg";
  return {
    title: { absolute: title },
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      title, description: o.description, url: o.path, siteName: business.name, type: "website", locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: o.description, images: [image] },
  };
}

export function studioSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${siteUrl}/#studio`,
    name: business.name,
    description: "Men's grooming studio and barbershop in Midtown Reno, Nevada.",
    url: siteUrl,
    telephone: "+1-775-742-5567",
    email: business.email,
    image: `${siteUrl}/og/default.jpg`,
    logo: `${siteUrl}/brand/emblem.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.street}, ${business.address.suite}`,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "US",
    },
    openingHoursSpecification: business.hours
      .filter((h) => h.opens)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.opens, closes: h.closes })),
    hasMap: business.directionsUrl,
    sameAs: [
      "https://www.instagram.com/membersonlyreno/",
      "https://www.yelp.com/biz/members-only-hair-studio-reno",
      business.booking.discover,
    ],
    potentialAction: { "@type": "ReserveAction", target: business.booking.primary },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem", position: i + 1, name: t.name, item: `${siteUrl}${t.path === "/" ? "" : t.path}`,
    })),
  };
}

/** "09:00" to "9 AM" */
export function hour(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}
