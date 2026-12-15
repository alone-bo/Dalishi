import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { advantages } from "@/data/company";

export default function WhyBaoTian() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <span className="eyebrow">05 — Why BaoTian</span>
              <h2 className="section-title mt-6">
                Built on material choice, processing and <em>follow-through.</em>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-ink/62">
                Every claim on this page comes from BaoTian&apos;s company profile — no inflated numbers, no invented
                certifications. Just what the company does, and how it helps international buyers specify natural stone
                with confidence.
              </p>
              <div className="mt-9">
                <Link href="/about" className="link-arrow">
                  More about BaoTian
                  <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {advantages.map((item, i) => (
                <Reveal key={item.no} delay={(i % 2) * 90} className="border-t border-ink/15 pt-6">
                  <span className="font-display text-[1.1rem] italic text-brass">{item.no}</span>
                  <h3 className="mt-2.5 font-display text-[1.65rem] leading-[1.12]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
