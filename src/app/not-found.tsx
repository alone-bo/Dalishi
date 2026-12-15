import Link from "next/link";
import { ArrowRight, Home, Layers } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-ink text-paper">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/images/stock/marble-texture-white.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(90deg, rgba(12,12,12,0.96) 0%, rgba(14,14,14,0.82) 50%, rgba(14,14,14,0.62) 100%)" }}
        aria-hidden
      />
      <div className="container-x relative w-full pb-20 pt-40">
        <p className="eyebrow eyebrow-light">Error 404 — Page not found</p>
        <p className="mt-6 font-display text-[clamp(6rem,18vw,13rem)] leading-[0.8] tracking-[-0.03em] text-paper/16" aria-hidden>
          404
        </p>
        <h1 className="-mt-4 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.0] md:-mt-10">
          This stone isn&apos;t in our <em className="font-normal italic text-paper/85">library.</em>
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/65">
          The page you are looking for may have been moved, renamed or never existed. Let&apos;s get you back to the
          right material.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-light">
            <Home size={15} strokeWidth={1.7} aria-hidden />
            Back to Home
          </Link>
          <Link href="/products" className="btn btn-outline-light">
            <Layers size={15} strokeWidth={1.7} aria-hidden />
            Browse Materials
          </Link>
          <Link href="/contact" className="btn btn-outline-light">
            Contact Us
            <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
