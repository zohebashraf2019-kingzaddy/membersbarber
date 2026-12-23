import type { MetadataRoute } from "next";
import { activeArtists } from "@/data/artists";
import { cancellationPolicy } from "@/data/policies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/artists", "/services", "/reviews", "/gallery", "/contact", "/book", ...(cancellationPolicy.ownerApproved ? ["/policies"] : [])];
  return [...pages, ...activeArtists.map((a) => `/artists/${a.slug}`)].map((p) => ({ url: siteUrl + p }));
}
