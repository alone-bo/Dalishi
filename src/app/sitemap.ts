import type { MetadataRoute } from "next";
import { products, categories } from "@/data/products";
import { news } from "@/data/news";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/manufacturing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
    { path: "/news", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/credits", priority: 0.2, changeFrequency: "yearly" },
  ];

  const categoryRoutes = categories.flatMap((c) => [
    { url: `${siteUrl}/products?category=${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    ...(c.subcategories ?? []).map((s) => ({
      url: `${siteUrl}/products?category=${c.slug}&sub=${s.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ]);

  return [
    ...staticRoutes.map((r) => ({
      url: `${siteUrl}${r.path === "/" ? "" : r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...categoryRoutes,
    ...products.map((p) => ({
      url: `${siteUrl}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...news.map((n) => ({
      url: `${siteUrl}/news/${n.slug}`,
      lastModified: new Date(n.date + "T00:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
