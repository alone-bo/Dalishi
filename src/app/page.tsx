import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HomeIntro from "@/components/home/HomeIntro";
import MaterialMarquee from "@/components/home/MaterialMarquee";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import ManufacturingTeaser from "@/components/home/ManufacturingTeaser";
import WhyBaoTian from "@/components/home/WhyBaoTian";
import ApplicationsGrid from "@/components/home/ApplicationsGrid";
import CasesTeaser from "@/components/home/CasesTeaser";
import CTASection from "@/components/common/CTASection";
import { buildMetadata, defaultDescription, defaultTitle } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import JsonLd from "@/components/common/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  noTemplate: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <Hero />
      <HomeIntro />
      <MaterialMarquee />
      <CategoryGrid />
      <FeaturedProducts />
      <ManufacturingTeaser />
      <WhyBaoTian />
      <ApplicationsGrid />
      <CasesTeaser />
      <CTASection />
    </>
  );
}
