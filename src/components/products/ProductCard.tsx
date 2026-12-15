import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  showQuoteLink?: boolean;
};

export default function ProductCard({ product, priority = false, showQuoteLink = true }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block overflow-hidden bg-[#f0ede7]"
        aria-label={`View details for ${product.name}`}
      >
        <div className="aspect-[4/3] w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={`${product.name} (${product.chineseName}) — ${product.categoryName} stone sample`}
            width={800}
            height={600}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
        </div>
        <span className="absolute left-4 top-4 bg-ink/85 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-paper uppercase backdrop-blur-sm">
          {product.categoryName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <p className="min-h-[2.4em] text-[0.68rem] font-semibold leading-[1.2] tracking-[0.18em] text-ink/45 uppercase">
          {product.color} · {product.texture}
        </p>
        <h3 className="mt-2 font-display text-[1.65rem] leading-[1.08]">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-brass">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs tracking-wide text-ink/45">
          {product.chineseName}
        </p>
        <p className="mb-5 mt-3 text-sm leading-relaxed text-ink/65">{product.shortDescription}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:text-brass"
          >
            View Details
            <ArrowRight size={13} strokeWidth={1.7} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          {showQuoteLink ? (
            <Link
              href={`/contact?product=${product.slug}#inquiry`}
              className="text-[0.7rem] font-medium tracking-[0.06em] text-ink/50 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              Request a Quote
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
