import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import { categories, getCategoryCount } from "@/data/products";

const layout: Record<string, string> = {
  granite: "lg:col-span-5 lg:row-span-2 min-h-[420px] lg:min-h-[760px]",
  marble: "lg:col-span-7 min-h-[350px] lg:min-h-[370px]",
  luxury: "lg:col-span-4 min-h-[350px] lg:min-h-[370px]",
  craft: "lg:col-span-3 min-h-[350px] lg:min-h-[370px]",
};

const imagePosition: Record<string, string> = {
  granite: "center 45%",
  marble: "center 22%",
  luxury: "center 42%",
  craft: "center 48%",
};

const titleSize: Record<string, string> = {
  granite: "text-[2.5rem] md:text-[3.3rem]",
  marble: "text-[2rem] md:text-[2.5rem]",
  luxury: "text-[1.75rem] md:text-[2.1rem]",
  craft: "text-[1.65rem] md:text-[1.95rem]",
};

export default function CategoryGrid() {
  return (
    <section className="bg-paper pb-24 md:pb-32 lg:pb-36">
      <div className="container-x">
        <SectionHeader
          eyebrow="02 — Material Library"
          title={
            <>
              Four material families. <em>One</em> supply-chain partner.
            </>
          }
          intro="From structural granite and classic marble to statement luxury stone and precision-crafted stonework — every family is selected, coordinated and processed through BaoTian."
          link={{ label: "Explore all materials", href: "/products" }}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          {categories.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 90} className={`${layout[cat.slug]} ${cat.slug === "granite" ? "md:col-span-2 lg:col-span-5" : ""} ${cat.slug === "marble" ? "md:col-span-2 lg:col-span-7" : ""}`}>
              <Link
                href={`/products?category=${cat.slug}`}
                className="group relative flex h-full w-full flex-col justify-end overflow-hidden bg-charcoal text-paper"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={`${cat.name} material board — selected stone swatches from BaoTian`}
                  loading="lazy"
                  style={{ objectPosition: imagePosition[cat.slug] }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-95"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(6,6,6,0.985) 0%, rgba(7,7,7,0.95) 34%, rgba(8,8,8,0.78) 58%, rgba(10,10,10,0.28) 86%, rgba(10,10,10,0.2) 100%)",
                  }}
                  aria-hidden
                />
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-paper/35 text-paper transition-all duration-500 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                  <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <div className="relative p-6 md:p-8">
                  <div className="flex items-center gap-3 text-[0.66rem] font-semibold tracking-[0.2em] text-paper/55 uppercase">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-6 bg-paper/35" />
                    <span>{getCategoryCount(cat.slug)} selected materials</span>
                  </div>
                  <h3 className={`mt-3 font-display leading-[1.04] ${titleSize[cat.slug]}`}>
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs tracking-[0.08em] text-paper/55">{cat.zh}</p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">{cat.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
