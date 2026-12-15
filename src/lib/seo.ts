import type { Metadata } from "next";

const FALLBACK_SITE_URL = "https://www.baotianstone.com";

/**
 * Normalises NEXT_PUBLIC_SITE_URL and never lets an invalid value crash the build.
 * Hosting panels sometimes inject placeholder values (e.g. "123456"); those are
 * ignored with a warning and the fallback origin is used instead.
 */
function resolveSiteUrl(raw: string | undefined): string {
  const value = (raw ?? "").trim();
  if (!value) return FALLBACK_SITE_URL;
  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    const host = url.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";
    // Require a real domain name (e.g. example.com) — this also rejects values such as
    // "123456", which WHATWG URL parsing would otherwise reinterpret as an IPv4 address.
    const looksLikeDomain = /^[a-z0-9-]+(\.[a-z0-9-]+)*\.([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(host);
    if ((url.protocol !== "http:" && url.protocol !== "https:") || (!isLocal && !looksLikeDomain)) {
      console.warn(`[seo] Ignoring invalid NEXT_PUBLIC_SITE_URL="${value}". Using ${FALLBACK_SITE_URL} instead.`);
      return FALLBACK_SITE_URL;
    }
    return `${url.origin}${url.pathname.replace(/\/+$/, "")}`;
  } catch {
    console.warn(`[seo] Ignoring invalid NEXT_PUBLIC_SITE_URL="${value}". Using ${FALLBACK_SITE_URL} instead.`);
    return FALLBACK_SITE_URL;
  }
}

export const siteUrl = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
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
