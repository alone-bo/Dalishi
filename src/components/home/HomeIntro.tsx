import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { company } from "@/data/company";

export default function HomeIntro() {
  return (
    <section className="bg-paper py-24 md:py-32 lg:py-36">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">01 — Who We Are</span>
            <h2 className="section-title mt-6">
              A stone supply chain built for <em>interior</em> and <em>exterior</em> projects.
            </h2>
            <div className="mt-9">
              <Link href="/about" className="link-arrow">
                About BaoTian
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1.08rem] leading-relaxed text-ink/78">{company.intro}</p>
            <p className="mt-5 leading-relaxed text-ink/62">{company.intro2}</p>
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/10 pt-6 text-sm">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">Core materials</p>
                <p className="mt-1.5 font-medium">Granite · Marble · Luxury Stone · Sintered Slab</p>
              </div>
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">Also supplied</p>
                <p className="mt-1.5 font-medium">Waterjet Medallions · Mosaics · Quartz · Finished Stonework</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-5">
          <Reveal className="md:col-span-5">
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-paper-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/factory/factory-workshop.jpg"
                  alt="BaoTian stone workshop interior with rows of panels laid out for processing"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[0.7rem] tracking-[0.08em] text-ink/45 uppercase">
                <span>BaoTian processing workshop</span>
                <span>Company profile</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100} className="md:col-span-3">
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-paper-deep md:aspect-[3/4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/factory/factory-building.jpg"
                  alt="BaoTian company building in Yun'an District, Yunfu City, Guangdong"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[0.7rem] tracking-[0.08em] text-ink/45 uppercase">
                <span>Yunfu · Guangdong</span>
                <span>Company profile</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={180} className="md:col-span-4">
            <div className="noise relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden bg-charcoal p-8 text-paper md:p-10">
              <div>
                <p className="eyebrow eyebrow-light">Since 2014</p>
                <p className="mt-6 font-display text-[2.6rem] leading-[1.05] md:text-[3.1rem]">
                  More than a decade in stone, <em className="font-normal italic text-paper/80">from Yunfu to the world.</em>
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-paper/15 pt-6">
                <div>
                  <p className="font-display text-4xl">10+</p>
                  <p className="mt-1 text-xs leading-snug text-paper/55">Years in processing, sales &amp; decoration</p>
                </div>
                <div>
                  <p className="font-display text-4xl">2</p>
                  <p className="mt-1 text-xs leading-snug text-paper/55">Supply streams: imported &amp; domestic stone</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
