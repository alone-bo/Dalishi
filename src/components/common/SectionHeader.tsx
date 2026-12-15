import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
  link?: { label: string; href: string };
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  intro,
  light = false,
  align = "left",
  link,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-8 ${
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <Reveal className={`max-w-3xl ${align === "center" ? "flex flex-col items-center" : ""}`}>
        <span className={`eyebrow ${light ? "eyebrow-light" : ""} ${align === "center" ? "eyebrow-no-line" : ""}`}>
          {eyebrow}
        </span>
        <h2 className={`section-title mt-5 ${light ? "text-paper" : "text-ink"}`}>{title}</h2>
        {intro ? (
          <p className={`mt-6 max-w-2xl text-[0.98rem] leading-relaxed ${light ? "text-paper/65" : "text-ink/65"}`}>
            {intro}
          </p>
        ) : null}
      </Reveal>
      {link ? (
        <Reveal delay={120} className="shrink-0">
          <Link href={link.href} className={`link-arrow ${light ? "link-arrow-light" : ""}`}>
            {link.label}
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
          </Link>
        </Reveal>
      ) : null}
    </div>
  );
}
