import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import { applicationAreas } from "@/data/company";

export default function ApplicationsGrid() {
  return (
    <section className="border-t border-ink/8 bg-paper-deep/40 py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="06 — Applications"
          title={
            <>
              Stone for every surface, <em>inside and out.</em>
            </>
          }
          intro="BaoTian's materials are specified across residential, hospitality and commercial projects — from interior floors, walls, kitchens and bathrooms to high-rise curtain walls, dry-hung facades and landscape stonework."
          link={{ label: "Explore applications", href: "/projects" }}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {applicationAreas.map((area, i) => (
            <Reveal key={area.slug} delay={(i % 3) * 90}>
              <Link
                href="/projects"
                className="group relative block aspect-[4/5] overflow-hidden bg-charcoal text-paper sm:aspect-[3/4]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={area.image}
                  alt={area.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(9,9,9,0.93) 0%, rgba(10,10,10,0.52) 42%, rgba(10,10,10,0.05) 75%)",
                  }}
                  aria-hidden
                />
                <span className="absolute right-4 top-4 border border-paper/30 bg-ink/25 px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.16em] text-paper/75 uppercase backdrop-blur-sm">
                  {area.imageKind === "stock" ? "Atmosphere image · stock" : "Reference · company profile"}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-paper/50 uppercase">
                    {String(i + 1).padStart(2, "0")} — Application
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.95rem] leading-[1.05] md:text-[2.2rem]">{area.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/68">{area.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.18em] text-paper/80 uppercase">
                    See reference cases
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
