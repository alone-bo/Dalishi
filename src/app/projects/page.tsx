import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import ProjectExplorer from "@/components/projects/ProjectExplorer";
import Reveal from "@/components/common/Reveal";
import CTASection from "@/components/common/CTASection";
import JsonLd from "@/components/common/JsonLd";
import { caseStudies } from "@/data/projects";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects & Stone Applications — Interiors, Facades and Landscapes",
  description:
    "Explore 27 reference applications from BaoTian's company profile: marble dining tables and bathrooms, luxury stone feature walls, hotel lobbies, granite facades, paving and landscape stonework.",
  path: "/projects",
  image: "/assets/images/projects/case-feature-wall-bookmatch.jpg",
  keywords: [
    "Marble Interior",
    "Granite Facade",
    "Luxury Hotel Marble Interior",
    "Marble Flooring",
    "Natural Stone Wall",
    "Stone Architectural Project",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <PageHero
        eyebrow="Applications & Case References"
        title={
          <>
            Stone applications, <em className="font-normal italic text-paper/88">from interiors to landscapes.</em>
          </>
        }
        description="Twenty-seven reference applications from BaoTian's company profile — showing how granite, marble, luxury stone and crafted elements come together across hotels, villas, facades and gardens."
        image="/assets/images/stock/hotel-resort-exterior.jpg"
        imageAlt="Resort hotel exterior and pool at dusk — stock atmosphere photograph"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          {/* Honest disclosure panel */}
          <Reveal className="mb-12 grid gap-6 border border-ink/10 bg-paper-deep/45 p-6 md:grid-cols-12 md:items-center md:p-8">
            <div className="flex items-start gap-4 md:col-span-8">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brass/50 text-brass">
                <Info size={16} strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <p className="eyebrow eyebrow-no-line">About these references</p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/65">
                  Every image on this page is reproduced from the selected cases display (部分案例展示) in BaoTian&apos;s
                  own company profile — not from stock libraries. The profile does not name the individual projects, so
                  we describe each one by application and material. Project names, locations and material schedules can
                  be requested from our team.
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-4 border-t border-ink/10 pt-5 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div>
                <dt className="text-[0.6rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">References</dt>
                <dd className="mt-1 font-display text-[2rem] leading-none">{caseStudies.length}</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">Areas</dt>
                <dd className="mt-1 font-display text-[2rem] leading-none">6</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">Source</dt>
                <dd className="mt-1 font-display text-[1.15rem] leading-tight">Company profile</dd>
              </div>
            </dl>
          </Reveal>

          <ProjectExplorer />
        </div>
      </section>

      <section className="border-t border-ink/8 bg-[#fbfaf7] py-20 md:py-24">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-8">
            <span className="eyebrow">From reference to your project</span>
            <h2 className="section-title mt-5">
              Like a scheme you see here? <em>Let&apos;s adapt it.</em>
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink/62">
              Share the reference image, your drawings or the room you have in mind. BaoTian&apos;s team can suggest
              matching granite, marble, luxury stone or waterjet work — and confirm dimensions, finishes and processing
              for your project.
            </p>
          </Reveal>
          <Reveal delay={120} className="flex flex-wrap gap-4 md:col-span-4 md:justify-end">
            <Link href="/contact?intent=quote#inquiry" className="btn btn-dark">
              Request A Quote
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
            </Link>
            <Link href="/products" className="btn btn-outline">
              Browse Materials
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Planning a hotel, villa or commercial stone package?"
        description="Tell us about the spaces, the look you want and your timeline — we will help match the right stone and processing."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Get A Quote"
        secondaryHref="/contact?intent=quote#inquiry"
      />
    </>
  );
}
