import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projekti } from "@/lib/projekti";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/projekti`, priority: 0.8 },
    { url: `${base}/usluge`, priority: 0.8 },
    { url: `${base}/o-nama`, priority: 0.6 },
    { url: `${base}/kontakt`, priority: 0.8 },
    { url: `${base}/politika-privatnosti`, priority: 0.2 },
    ...projekti.map((p) => ({ url: `${base}/projekti/${p.slug}`, priority: 0.6 })),
  ];
}
