import { company, contact } from "@/data/company";
import { absoluteUrl, siteName, siteUrl } from "./seo";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.brand,
    alternateName: [company.brandZh, company.legalNameEn, company.legalNameZh],
    url: siteUrl,
    logo: absoluteUrl("/assets/brand/baotian-logo-transparent.png"),
    image: absoluteUrl("/assets/brand/baotian-logo-original.png"),
    description:
      "Professional natural stone supplier and manufacturer established in 2014 in Yun'an District, Yunfu City, Guangdong, offering imported and domestic granite, marble, luxury stone and sintered slabs.",
    foundingDate: String(company.established),
    telephone: contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yunfu City",
      addressRegion: "Guangdong Province",
      addressCountry: "CN",
      description: "Yun'an District, Yunfu City, Guangdong Province, China (street address pending confirmation)",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phoneDisplay,
      contactType: "sales",
      availableLanguage: ["English", "Chinese"],
    },
    knowsAbout: [
      "Granite",
      "Marble",
      "Luxury stone",
      "Sintered stone slab",
      "Waterjet medallion",
      "Mosaic tiles",
      "Natural stone supply chain",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: {
  name: string;
  chineseName: string;
  slug: string;
  image: string;
  shortDescription: string;
  description: string[];
  categoryName: string;
  color: string;
  texture: string;
  applications: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} (${product.chineseName})`,
    image: [absoluteUrl(product.image)],
    description: product.description.join(" "),
    sku: product.slug,
    category: product.categoryName,
    brand: { "@type": "Brand", name: "BaoTian" },
    manufacturer: { "@id": `${siteUrl}/#organization` },
    url: absoluteUrl(`/products/${product.slug}`),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Stone type", value: product.categoryName },
      { "@type": "PropertyValue", name: "Colour", value: product.color },
      { "@type": "PropertyValue", name: "Texture", value: product.texture },
      { "@type": "PropertyValue", name: "Chinese name", value: product.chineseName },
    ],
    keywords: product.applications.join(", "),
  };
}

export function articleJsonLd(article: {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  cover: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    image: [absoluteUrl(article.cover)],
    articleSection: article.category,
    author: { "@type": "Organization", name: article.author, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: absoluteUrl(`/news/${article.slug}`),
  };
}
