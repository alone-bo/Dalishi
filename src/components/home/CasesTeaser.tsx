import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import { caseStudies, getCaseCategoryName } from "@/data/projects";

const picks = ["round-dining-table-black-marble", "hotel-lobby-geometric-stone-floor", "hotel-facade-warm-tone-stone"];

export default function CasesTeaser() {
  const selected = picks
    .map((slug) => caseStudies.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section className="noise relative overflow-hidden bg-charcoal py-24 text-paper md:py-32">
      <div className="container-x relative">
        <SectionHeader
          light
          eyebrow="07 — Case References"
          title={
            <>
              Stone applications from <em className="text-paper/85">real projects.</em>
            </>
          }
          intro="Selected reference applications from BaoTian's company profile — the stone schemes, detailing and material pairings the company has delivered across interiors and exteriors."
          link={{ label: `View all ${caseStudies.length} references`, href: "/projects" }}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          {selected.map((item, i) => (
            <Reveal key={item.slug} delay={i * 100}>
              <Link href={`/projects#${item.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                  />
                  <span className="absolute left-4 top-4 bg-ink/80 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.16em] text-paper/85 uppercase backdrop-blur-sm">
                    Reference application
                  </span>
                </div>
                <div className="mt-5 flex min-w-0 items-center gap-3 text-[0.64rem] font-semibold tracking-[0.18em] text-paper/45 uppercase">
                  <span className="shrink-0">{getCaseCategoryName(item.category)}</span>
                  <span className="h-px w-5 shrink-0 bg-paper/25" />
                  <span className="truncate">{item.stoneType}</span>
                </div>
                <h3 className="mt-2.5 font-display text-[1.7rem] leading-[1.1] transition-colors group-hover:text-brass-light">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/58">{item.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col gap-4 border-t border-paper/12 pt-6 text-xs leading-relaxed text-paper/45 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">
            Reference images are reproduced from BaoTian&apos;s company profile (部分案例展示). They illustrate
            application types; project names, locations and material schedules are available from our team on request.
          </p>
          <Link href="/projects" className="link-arrow link-arrow-light shrink-0 !text-[0.68rem]">
            All application references
            <ArrowRight size={14} strokeWidth={1.6} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
