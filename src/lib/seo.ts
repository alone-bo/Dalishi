import type { Metadata } from "next";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.baotianstone.com").replace(/\/$/, "");
export const siteName = "BaoTian Natural Stone";
export const defaultTitle = "BaoTian | Natural Stone Supplier & Manufacturer — Granite & Marble";
export const defaultDescription =
  "BaoTian is a professional natural stone supplier and manufacturer in Yunfu, Guangdong, offering imported and domestic granite, marble, luxury stone and sintered slabs for global projects.";
export const defaultOgImage = "/assets/images/stock/hero-architecture.jpg";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  noTemplate?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  keywords = [],
  type = "website",
  publishedTime,
  noTemplate = false,
}: MetaInput): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  const ogImage = image.startsWith("http") ? image : `${siteUrl}${image}`;
  return {
    title: noTemplate ? { absolute: title } : title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical: url },
    openGraph: {
      title: noTemplate ? title : `${title} | BaoTian`,
      description,
      url,
      siteName,
      locale: "en_US",
      type,
      images: [{ url: ogImage, width: 1200, height: 800, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: noTemplate ? title : `${title} | BaoTian`,
      description,
      images: [ogImage],
    },
  };
}

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
