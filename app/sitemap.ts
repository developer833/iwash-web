import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { audiences } from "@/lib/audiences";
import { servicePages } from "@/lib/servicePages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/laundry-service-kochi", "/download", "/prices", "/testimonials", "/contact", "/locations", "/blog", ...audiences.map((a) => `/${a.slug}`), ...articles.map((a) => `/blog/${a.slug}`), ...servicePages.map((s) => `/services/${s.slug}`), ...site.areas.map((a) => `/locations/${a.slug}`)];
  return pages.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/prices" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/download" ? 0.9 : 0.7,
  }));
}
