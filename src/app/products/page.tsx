import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/common/PageHero";
import ProductExplorer from "@/components/products/ProductExplorer";
import CTASection from "@/components/common/CTASection";
import JsonLd from "@/components/common/JsonLd";
import Reveal from "@/components/common/Reveal";
import { categories, products } from "@/data/products";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Natural Stone Products — Granite, Marble, Luxury Stone & Sintered Slab",
  description:
    "Browse BaoTian's library of 100 selected natural stone materials: granite, black & white marble, beige & grey marble, luxury stone, sintered slabs, waterjet medallions, mosaics and quartz.",
  path: "/products",
  image: "/assets/images/categories/marble.jpg",
  keywords: [
    "Granite Slabs",
    "Marble Slabs",
    "Wholesale Granite",
    "Wholesale Marble",
    "Natural Stone Supplier",
    "Luxury Stone",
    "Sintered Slab",
    "Waterjet Medallion",
  ],
});

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Natural Stone Products — BaoTian",
  url: absoluteUrl("/products"),
  description:
    "Selected granite, marble, luxury stone, sintered slab, mosaic, waterjet and quartz materials supplied by BaoTian.",
  isPartOf: { "@id": absoluteUrl("/#website") },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.slice(0, 30).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${p.name} (${p.chineseName})`,
      url: absoluteUrl(`/products/${p.slug}`),
    })),
  },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
          collectionJsonLd,
        ]}
      />
      <PageHero
        eyebrow="Material Library"
        title={
          <>
            Natural stone products for <em className="font-normal italic text-paper/88">every application.</em>
          </>
        }
        description="One hundred selected materials across granite, marble, luxury stone, sintered slab, mosaic, waterjet and quartz — each shown as it appears in BaoTian's 2026 company profile."
        image="/assets/images/stock/marble-texture-white.jpg"
        imageAlt="Close view of soft white marble veining"
        imagePosition="center 40%"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />

      <section className="bg-paper py-14 md:py-20">
        <div className="container-x">
          <Suspense
            fallback={
              <div className="py-20 text-center">
                <p className="text-sm tracking-[0.16em] text-ink/45 uppercase">Loading material library…</p>
              </div>
            }
          >
            <ProductExplorer products={products} categories={categories} />
          </Suspense>

          <Reveal className="mt-20 grid gap-8 border-t border-ink/10 pt-10 md:grid-cols-3">
            <div>
              <p className="eyebrow eyebrow-no-line">A note on specifications</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                Swatches shown are photographic reproductions from BaoTian&apos;s company profile. Natural stone varies
                between blocks and slabs — always approve the actual slab and confirm dimensions, thickness and finish
                before ordering.
              </p>
            </div>
            <div>
              <p className="eyebrow eyebrow-no-line">Custom processing</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                BaoTian&apos;s mature processing line accepts customised orders. Cut-to-order dimensions, edge details and
                fabrication requirements can be discussed with our team for each material.
              </p>
            </div>
            <div>
              <p className="eyebrow eyebrow-no-line">Need something else?</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                The library shows selected materials only. Tell us the colour, vein or performance you need and we will
                check our imported and domestic supply for suitable options.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Found a material for your project?"
        description="Send us the product name, estimated quantity and destination — we will come back with availability, processing options and next steps."
        primaryLabel="Request A Quote"
        primaryHref="/contact?intent=quote#inquiry"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
