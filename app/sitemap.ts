import type { MetadataRoute } from "next";
import { contact } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = contact.siteUrl;

  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}