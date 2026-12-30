import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/solutions", "/industries", "/waste-heat-recovery", "/projects", "/contact"];
  return [
    ...staticRoutes.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${siteUrl}/solutions/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
