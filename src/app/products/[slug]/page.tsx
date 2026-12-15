import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ProductGallery from "@/components/products/ProductGallery";
import ProductCard from "@/components/products/ProductCard";
import Reveal from "@/components/common/Reveal";
import JsonLd from "@/components/common/JsonLd";
import CTASection from "@/components/common/CTASection";
import {
  getCategory,
  getProductBySlug,
  getRelatedProducts,
  getSubcategory,
  products,
} from "@/data/products";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Material Not Found" };
  const titleLabel =
    product.category === "craft"
      ? `${product.name} — ${product.categoryName}`
      : `${product.name} — ${product.color} ${product.categoryName}`;
  return buildMetadata({
    title: titleLabel,
    description: `${product.shortDescription} Explore ${product.name} (${product.chineseName}) from BaoTian's ${product.categoryName.toLowerCase()} range — colour, texture, applications and inquiry.`,
    path: `/products/${product.slug}`,
    image: product.image,
    keywords: [
      product.name,
      product.chineseName,
      `${product.name} ${product.categoryName}`,
      `${product.name} supplier`,
      `${product.color} ${product.categoryName.toLowerCase()}`,
      "Natural Stone Supplier",
    ],
  });
}

export default async function ProductDetailPage({ params }: Params) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const subcategory = getSubcategory(product.category, product.subcategory);
  const related = getRelatedProducts(product, 4);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    ...(category ? [{ name: category.name, path: `/products?category=${category.slug}` }] : []),
    { name: product.name, path: `/products/${product.slug}` },
  ];

  const specs = [
    { label: "Material type", value: product.categoryName },
    ...(subcategory ? [{ label: "Collection", value: `${subcategory.name} (${subcategory.zh})` }] : []),
    { label: "Chinese name", value: product.chineseName },
    { label: "Colour", value: product.color },
    { label: "Texture / figure", value: product.texture },
  ];

  const orderNotes = [
    { label: "Place of origin", value: "Not stated in the company profile — confirmed for the specific block or slab on request." },
    { label: "Available dimensions", value: "Custom processing is available. Confirm slab, tile or cut-to-order dimensions with our team." },
    { label: "Surface finish", value: "Finish to be agreed for your order — discuss your specification with our sales team." },
    { label: "Technical data", value: "Material-specific technical data sheet provided on request for the selected stone." },
    { label: "Packing & lead time", value: "Confirmed per order and destination port." },
  ];

  const gallery = product.gallery.map((src, i) => ({
    src,
    alt:
      i === 0
        ? `${product.name} (${product.chineseName}) — ${product.categoryName} sample from BaoTian`
        : `${product.name} — detail view ${i + 1}`,
    caption: `${product.name} · ${product.chineseName} · BaoTian company profile`,
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          productJsonLd({
            name: product.name,
            chineseName: product.chineseName,
            slug: product.slug,
            image: product.image,
            shortDescription: product.shortDescription,
            description: product.description,
            categoryName: product.categoryName,
            color: product.color,
            texture: product.texture,
            applications: product.applications,
          }),
        ]}
      />

      <section className="bg-paper pb-16 pt-28 md:pb-20 lg:pt-36">
        <div className="container-x">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <ProductGallery images={gallery} name={product.name} />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Link
                  href={`/products?category=${product.category}`}
                  className="eyebrow eyebrow-no-line !text-brass transition-colors hover:text-ink"
                >
                  {product.categoryName}
                </Link>
                {subcategory ? (
                  <>
                    <span className="text-ink/25">/</span>
                    <Link
                      href={`/products?category=${product.category}&sub=${subcategory.slug}`}
                      className="eyebrow eyebrow-no-line transition-colors hover:text-ink"
                    >
                      {subcategory.name}
                    </Link>
                  </>
                ) : null}
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.9rem,5.4vw,4.8rem)] leading-[0.98]">{product.name}</h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tracking-wide text-ink/50">
                <span lang="zh-CN">{product.chineseName}</span>
                <span className="h-1 w-1 rounded-full bg-ink/25" aria-hidden />
                <span>{product.texture}</span>
              </p>

              <p className="mt-6 text-[1.08rem] leading-relaxed text-ink/75">{product.shortDescription}</p>

              <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-ink/10 py-6 sm:grid-cols-2">
                {specs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-[0.64rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">{s.label}</dt>
                    <dd className="mt-1 text-[0.95rem] font-medium text-ink/85">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={`/contact?product=${product.slug}#inquiry`} className="btn btn-dark">
                  Request A Quote
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
                </Link>
                <Link
                  href={`/products?category=${product.category}`}
                  className="link-arrow"
                >
                  <ArrowLeft size={14} strokeWidth={1.6} aria-hidden />
                  More {category?.name ?? "materials"}
                </Link>
              </div>

              <div className="mt-8 flex gap-3 border border-ink/10 bg-paper-deep/45 p-5">
                <Check size={17} strokeWidth={1.7} className="mt-0.5 shrink-0 text-brass" aria-hidden />
                <p className="text-xs leading-relaxed text-ink/60">
                  <span className="font-semibold text-ink/80">Natural variation:</span> every block of natural stone is
                  unique. Swatch images are indicative — our team will help you approve the actual slab, dimensions and
                  finish before production.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description + order notes */}
      <section className="border-t border-ink/8 bg-[#fbfaf7] py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">About this material</span>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.06]">
              {product.name} in <em>detail.</em>
            </h2>
            <div className="mt-6 space-y-5 text-[1rem] leading-relaxed text-ink/70">
              {product.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <h3 className="mt-10 font-display text-[1.7rem]">Typical applications</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {product.applications.map((app) => (
                <li
                  key={app}
                  className="border border-ink/15 bg-paper px-3.5 py-2 text-[0.8rem] text-ink/75"
                >
                  {app}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="border border-ink/10 bg-paper p-7 md:p-8">
              <span className="eyebrow eyebrow-no-line">Specifications &amp; ordering</span>
              <p className="mt-3 text-xs leading-relaxed text-ink/50">
                BaoTian&apos;s company profile does not publish material-specific technical values. The notes below
                explain what is confirmed for your order rather than guessing numbers.
              </p>
              <dl className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
                {orderNotes.map((row) => (
                  <div key={row.label} className="py-4">
                    <dt className="text-[0.66rem] font-semibold tracking-[0.16em] text-ink/45 uppercase">{row.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/75">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <Link href={`/contact?product=${product.slug}#inquiry`} className="btn btn-dark btn-sm w-full">
                  Ask about {product.name}
                  <ArrowRight size={14} strokeWidth={1.7} aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related products */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <span className="eyebrow">You may also like</span>
              <h2 className="section-title mt-5">
                Related <em>materials.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/products" className="link-arrow">
                View all materials
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Interested in ${product.name}?`}
        description="Send us your required dimensions, finish, estimated quantity and destination — our team will confirm availability and custom processing options."
        primaryLabel="Request A Quote"
        primaryHref={`/contact?product=${product.slug}#inquiry`}
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
