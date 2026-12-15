import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { defaultDescription, defaultOgImage, defaultTitle, siteName, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | BaoTian",
  },
  description: defaultDescription,
  applicationName: siteName,
  authors: [{ name: "BaoTian" }],
  creator: "BaoTian",
  publisher: "BaoTian",
  keywords: [
    "Granite Supplier",
    "Marble Supplier",
    "Natural Stone Supplier",
    "Granite Manufacturer",
    "Marble Manufacturer",
    "Granite Slabs",
    "Marble Slabs",
    "Natural Stone Manufacturer",
    "Wholesale Granite",
    "Wholesale Marble",
    "BaoTian",
  ],
  icons: {
    icon: [
      { url: "/assets/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/brand/icon.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: "/assets/brand/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/assets/brand/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: `${siteUrl}${defaultOgImage}`, width: 1200, height: 800, alt: "BaoTian — Natural Stone Supplier & Manufacturer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [`${siteUrl}${defaultOgImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171717",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[200] bg-ink px-4 py-3 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
