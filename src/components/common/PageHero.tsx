import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image: string;
  imageAlt?: string;
  breadcrumbs: Crumb[];
  children?: ReactNode;
  size?: "md" | "lg";
  imagePosition?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  breadcrumbs,
  children,
  size = "md",
  imagePosition = "center",
}: PageHeroProps) {
  const minH = size === "lg" ? "min-h-[78vh]" : "min-h-[58vh]";
  return (
    <section className={`relative isolate flex ${minH} items-end overflow-hidden bg-ink text-paper`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition: imagePosition }}
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(100deg, rgba(13,13,13,0.90) 0%, rgba(15,15,15,0.72) 42%, rgba(17,17,17,0.28) 100%), linear-gradient(to top, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0) 50%)",
        }}
        aria-hidden
      />
      <div className="container-x relative w-full pb-14 pt-40 md:pb-20 md:pt-48">
        <div className="animate-fade-up">
          <Breadcrumbs items={breadcrumbs} light />
          <span className="eyebrow eyebrow-light mt-8 block">{eyebrow}</span>
          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.9rem,6.2vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.015em]">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-paper/72">{description}</p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
