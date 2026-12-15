import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

const heroFacts = [
  { value: "Est. 2014", label: "Yun'an District, Yunfu · Guangdong" },
  { value: "10+ Years", label: "Stone processing, sales & decoration" },
  { value: "4 Families", label: "Granite, marble, luxury stone, craft" },
  { value: "100 Materials", label: "Selected varieties in our library" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-paper">
      {/* Stock architectural photography — atmosphere image, not a BaoTian project. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/images/stock/hero-architecture.jpg"
        alt="Contemporary white architectural facade with folded geometric planes against the sky"
        className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,10,10,0.94) 0%, rgba(12,12,12,0.82) 32%, rgba(14,14,14,0.42) 68%, rgba(12,12,12,0.55) 100%), linear-gradient(to top, rgba(9,9,9,0.9) 0%, rgba(9,9,9,0.1) 46%, rgba(9,9,9,0.35) 100%)",
        }}
        aria-hidden
      />
      <div className="noise absolute inset-0 -z-10" aria-hidden />

      <div className="container-x relative w-full pb-10 pt-40 md:pb-14 md:pt-48">
        <div className="max-w-4xl">
          <p className="eyebrow eyebrow-light animate-fade-up" style={{ animationDelay: "80ms" }}>
            Imported &amp; Domestic Natural Stone · Since 2014
          </p>
          <h1
            className="animate-fade-up mt-7 font-display text-[clamp(3.3rem,8.4vw,7.6rem)] font-medium leading-[0.9] tracking-[-0.02em]"
            style={{ animationDelay: "180ms" }}
          >
            Natural Stone.
            <span className="mt-1 block font-normal italic text-paper/88">Timeless Architecture.</span>
          </h1>
          <p
            className="animate-fade-up mt-8 max-w-xl text-[1.05rem] leading-relaxed text-paper/72 md:text-[1.15rem]"
            style={{ animationDelay: "300ms" }}
          >
            Premium Granite &amp; Marble Solutions for Global Projects.
          </p>
          <div className="animate-fade-up mt-9 flex flex-wrap gap-4" style={{ animationDelay: "420ms" }}>
            <Link href="/products" className="btn btn-light">
              Explore Our Products
              <ArrowRight size={16} strokeWidth={1.7} aria-hidden />
            </Link>
            <Link href="/contact?intent=quote#inquiry" className="btn btn-outline-light">
              Request A Quote
            </Link>
          </div>
          <p className="animate-fade-up mt-8 text-[0.68rem] font-semibold tracking-[0.2em] text-paper/45 uppercase" style={{ animationDelay: "520ms" }}>
            Granite · Marble · Luxury Stone · Sintered Slab · Waterjet · Mosaic · Quartz
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 md:mt-20 md:grid-cols-4 md:gap-8">
          {heroFacts.map((fact, i) => (
            <div key={fact.value} className="animate-fade-up" style={{ animationDelay: `${600 + i * 90}ms` }}>
              <p className="font-display text-[1.55rem] leading-none text-paper md:text-[1.85rem]">{fact.value}</p>
              <p className="mt-2 text-[0.72rem] leading-snug tracking-[0.04em] text-paper/55">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 items-center gap-4 xl:flex" aria-hidden>
        <span className="vertical-text text-[0.65rem] font-semibold tracking-[0.32em] text-paper/40 uppercase">
          BaoTian — Natural Stone Supply Chain
        </span>
        <span className="h-24 w-px bg-paper/25" />
      </div>

      <ArrowDown
        size={18}
        strokeWidth={1.4}
        aria-hidden
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-paper/50 md:block"
      />
    </section>
  );
}
