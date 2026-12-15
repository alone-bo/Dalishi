import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { company, factoryImages } from "@/data/company";

const capabilities = [
  {
    no: "01",
    title: "Material selection",
    body: "Imported and domestic granite, marble, luxury stone and sintered slabs, selected from quality origins around the world.",
  },
  {
    no: "02",
    title: "Custom processing",
    body: "A mature processing line takes on customised orders — cut-to-order stonework for interior and exterior applications.",
  },
  {
    no: "03",
    title: "Waterjet & inlay",
    body: "Waterjet-cut medallions and decorative patterns, shown on the production floor in BaoTian's company profile.",
  },
  {
    no: "04",
    title: "Finished stonework",
    body: "From mosaic assemblies to finished carved stone mantels, crafted elements are produced to complement the slab range.",
  },
];

export default function ManufacturingTeaser() {
  return (
    <section className="noise relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow eyebrow-light">04 — Manufacturing &amp; Processing</span>
            <h2 className="section-title mt-6 text-paper">
              From selected blocks to <em className="text-paper/85">project-ready</em> stone.
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-paper/62">{company.intro3}</p>
            <p className="mt-4 max-w-lg leading-relaxed text-paper/62">
              The company profile highlights a mature production line and the ability to undertake custom processing
              orders — supported by waterjet medallions, mosaics and finished stone pieces shown in its workshop imagery.
            </p>
            <div className="mt-9">
              <Link href="/manufacturing" className="link-arrow link-arrow-light">
                Inside manufacturing
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid sm:grid-cols-2">
              {capabilities.map((cap, i) => (
                <Reveal
                  key={cap.no}
                  delay={i * 90}
                  className="border-t border-paper/15 py-7 sm:odd:pr-7 sm:even:border-l sm:even:border-l-paper/15 sm:even:pl-7"
                >
                  <span className="font-display text-[1.05rem] italic text-brass-light">{cap.no}</span>
                  <h3 className="mt-3 font-display text-[1.7rem] leading-tight text-paper">{cap.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/58">{cap.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-12 md:gap-5">
          {factoryImages.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i * 100}
              className={i === 0 ? "md:col-span-3" : i === 1 ? "md:col-span-5" : "md:col-span-4"}
            >
              <figure className="group">
                <div className={`overflow-hidden bg-charcoal ${i === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-4 text-[0.7rem] tracking-[0.06em] text-paper/45 uppercase">
                  <span>{img.title}</span>
                  <span className="shrink-0 normal-case tracking-normal">BaoTian company profile</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
