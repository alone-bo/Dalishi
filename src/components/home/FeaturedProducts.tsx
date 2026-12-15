import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import ProductCard from "@/components/products/ProductCard";
import { getFeaturedProducts, products } from "@/data/products";

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();
  return (
    <section className="border-t border-ink/8 bg-[#fbfaf7] py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="03 — Featured Materials"
          title={
            <>
              Highlights from the <em>stone</em> library.
            </>
          }
          intro="A closer look at eight selected materials across granite, marble, luxury stone and sintered slab. Each entry shows the actual swatch from BaoTian's 2026 company profile."
          link={{ label: `View all ${products.length} materials`, href: "/products" }}
        />
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={(i % 4) * 80} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-relaxed text-ink/55">
            Looking for a specific colour, vein or size? Our full library covers 100 selected materials — and our team
            can source additional imported and domestic stones to suit your project.
          </p>
          <a href="/products" className="link-arrow shrink-0">
            Browse the full library
            <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
