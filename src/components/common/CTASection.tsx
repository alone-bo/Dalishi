import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

type CTASectionProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image?: string;
};

export default function CTASection({
  title = "Looking for a Reliable Natural Stone Partner?",
  description = "Let's discuss your next project and find the right stone solutions for your business.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  secondaryLabel = "Get A Quote",
  secondaryHref = "/contact?intent=quote#inquiry",
  image = "/assets/images/textures/cover-stone-pattern.jpg",
}: CTASectionProps) {
  return (
    <section className="noise relative isolate overflow-hidden bg-ink text-paper">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(15,15,15,0.95) 0%, rgba(17,17,17,0.82) 48%, rgba(17,17,17,0.55) 100%)",
        }}
        aria-hidden
      />
      <div className="container-x grid gap-10 py-24 md:grid-cols-12 md:items-end md:py-32">
        <Reveal className="md:col-span-8">
          <span className="eyebrow eyebrow-light">Start a conversation</span>
          <h2 className="section-title mt-6 max-w-3xl text-paper">{title}</h2>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-paper/68">{description}</p>
        </Reveal>
        <Reveal delay={140} className="flex flex-wrap gap-4 md:col-span-4 md:justify-end">
          <Link href={primaryHref} className="btn btn-light">
            {primaryLabel}
            <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
          </Link>
          <Link href={secondaryHref} className="btn btn-outline-light">
            {secondaryLabel}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
