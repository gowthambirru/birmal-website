import type { MetadataRoute } from "next";
import { origin, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only record significant content changes. Rebuilds alone do not change these dates.
  const updated = new Set(["/", "/products/", "/bulk-floor-cleaner/", "/about/", "/faq/", "/gallery/"]);
  return Object.keys(pages).map((path) => ({
    url: origin + path,
    ...(updated.has(path) && { lastModified: "2026-12-23" }),
  }));
}
