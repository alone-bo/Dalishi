"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Product, ProductCategory, StoneCategorySlug } from "@/data/products";

type Props = {
  products: Product[];
  categories: ProductCategory[];
};

export default function ProductExplorer({ products, categories }: Props) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const initialSub = searchParams.get("sub") ?? "all";
  const initialQuery = searchParams.get("q") ?? "";

  const validCategory = (c: string): boolean => c === "all" || categories.some((cat) => cat.slug === c);

  const [category, setCategory] = useState<string>(validCategory(initialCategory) ? initialCategory : "all");
  const [sub, setSub] = useState<string>(initialSub);
  const [query, setQuery] = useState<string>(initialQuery);
  const firstRender = useRef(true);

  const activeCategory = categories.find((c) => c.slug === category);

  // Sync URL without triggering a server round-trip.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (sub !== "all" && activeCategory?.subcategories?.some((s) => s.slug === sub)) params.set("sub", sub);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    window.history.replaceState(null, "", `/products${qs ? `?${qs}` : ""}`);
  }, [category, sub, query, activeCategory]);

  const selectCategory = (slug: string) => {
    setCategory(slug);
    setSub("all");
  };

  const clearAll = () => {
    setCategory("all");
    setSub("all");
    setQuery("");
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    categories.forEach((c) => {
      map[c.slug] = products.filter((p) => p.category === c.slug).length;
    });
    return map;
  }, [products, categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (sub !== "all" && p.subcategory !== sub) return false;
      if (q) {
        const haystack = `${p.name} ${p.chineseName} ${p.categoryName} ${p.color} ${p.texture} ${p.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, category, sub, query]);

  const hasActiveFilters = category !== "all" || sub !== "all" || query.trim() !== "";

  return (
    <div>
      {/* Filter bar */}
      <div className="bleed-x sticky top-[4.4rem] z-30 mb-10 border-y border-ink/10 bg-paper/95 py-4 backdrop-blur-md lg:top-[5.25rem]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
            <div role="tablist" aria-label="Filter by material category" className="flex w-max items-center gap-1.5">
              <button
                type="button"
                role="tab"
                aria-selected={category === "all"}
                onClick={() => selectCategory("all")}
                className={`flex items-center gap-2 border px-4 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  category === "all"
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-transparent text-ink/70 hover:border-ink/45 hover:text-ink"
                }`}
              >
                All Materials
                <span className={`text-[0.65rem] ${category === "all" ? "text-paper/60" : "text-ink/40"}`}>{counts.all}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  role="tab"
                  aria-selected={category === c.slug}
                  onClick={() => selectCategory(c.slug)}
                  className={`flex items-center gap-2 border px-4 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    category === c.slug
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 bg-transparent text-ink/70 hover:border-ink/45 hover:text-ink"
                  }`}
                >
                  {c.slug === "craft" ? "Mosaic, Waterjet & Quartz" : c.name}
                  <span className={`text-[0.65rem] ${category === c.slug ? "text-paper/60" : "text-ink/40"}`}>{counts[c.slug]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full xl:w-72">
            <Search size={15} strokeWidth={1.6} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden />
            <label htmlFor="product-search" className="sr-only">
              Search materials by name, colour or texture
            </label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, colour or texture…"
              className="field-input !py-2.5 !pl-10 !pr-9 text-sm"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/45 hover:text-ink"
              >
                <X size={15} strokeWidth={1.6} aria-hidden />
              </button>
            ) : null}
          </div>
        </div>

        {activeCategory?.subcategories?.length ? (
          <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto border-t border-ink/8 pt-3">
            <span className="mr-1 shrink-0 text-[0.64rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">
              Collection
            </span>
            {[{ slug: "all", name: `All ${activeCategory.name === "Marble" ? "Marble" : "Craft"}` }, ...activeCategory.subcategories].map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setSub(s.slug)}
                aria-pressed={sub === s.slug}
                className={`shrink-0 border px-3 py-1.5 text-xs transition-colors ${
                  sub === s.slug
                    ? "border-brass bg-brass/15 text-ink"
                    : "border-ink/12 text-ink/55 hover:border-ink/35 hover:text-ink"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Active category intro */}
      {activeCategory ? (
        <div key={activeCategory.slug} className="animate-fade-up mb-10 grid gap-6 border-b border-ink/10 pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-no-line">{activeCategory.zh}</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.03]">{activeCategory.name}</h2>
          </div>
          <p className="max-w-2xl text-[0.98rem] leading-relaxed text-ink/65 lg:col-span-7 lg:pt-2">{activeCategory.description}</p>
        </div>
      ) : null}

      {/* Result meta */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/55" aria-live="polite">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of {products.length} selected materials
          {query.trim() ? (
            <>
              {" "}for <span className="font-semibold text-ink">“{query.trim()}”</span>
            </>
          ) : null}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.14em] text-ink/60 uppercase underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
          >
            <X size={13} strokeWidth={1.7} aria-hidden />
            Clear filters
          </button>
        ) : null}
      </div>

      {/* Grid */}
      {filtered.length ? (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-7">
          {filtered.map((product, i) => (
            <ProductCard key={product.slug} product={product} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-ink/20 px-6 py-20 text-center">
          <p className="font-display text-[2rem] leading-tight">No materials match those filters.</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/55">
            Try a different keyword or browse the full library. If you are looking for a specific stone, our team can
            check availability from our imported and domestic supply.
          </p>
          <button type="button" onClick={clearAll} className="btn btn-dark btn-sm mt-7">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
