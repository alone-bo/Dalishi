"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { caseStudies, getCaseCategoryName, projectCategories, type CaseStudy, type ProjectCategory } from "@/data/projects";

type ModalState = { index: number } | null;

export default function ProjectExplorer() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [modal, setModal] = useState<ModalState>(null);

  const filtered = useMemo(
    () => (filter === "all" ? caseStudies : caseStudies.filter((c) => c.category === filter)),
    [filter],
  );

  // Open a case directly when arriving from a deep link such as /projects#hotel-facade-warm-tone-stone
  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!hash) return;
      const idx = caseStudies.findIndex((c) => c.slug === hash);
      if (idx >= 0) {
        setFilter("all");
        setModal({ index: idx });
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setModal((m) => {
        if (!m) return m;
        const current = caseStudies[m.index];
        // Navigate within the currently visible list when possible
        const list = filtered.length ? filtered : caseStudies;
        const pos = list.findIndex((c) => c.slug === current.slug);
        const next = list[(pos + dir + list.length) % list.length];
        const idx = caseStudies.findIndex((c) => c.slug === next.slug);
        return idx >= 0 ? { index: idx } : m;
      });
    },
    [filtered],
  );

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [modal, closeModal, step]);

  const active: CaseStudy | null = modal ? caseStudies[modal.index] : null;
  const modalPos = active ? filtered.findIndex((c) => c.slug === active.slug) : -1;

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {projectCategories.map((cat) => {
          const count = cat.slug === "all" ? caseStudies.length : caseStudies.filter((c) => c.category === cat.slug).length;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setFilter(cat.slug)}
              aria-pressed={filter === cat.slug}
              className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors ${
                filter === cat.slug
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {cat.name}
              <span className={`text-[0.64rem] ${filter === cat.slug ? "text-paper/55" : "text-ink/40"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-ink/55" aria-live="polite">
        Showing <span className="font-semibold text-ink">{filtered.length}</span> reference application
        {filtered.length === 1 ? "" : "s"}
        {filter !== "all" ? ` in ${projectCategories.find((c) => c.slug === filter)?.name}` : ""}.
      </p>

      {/* Grid */}
      <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
        {filtered.map((item, i) => (
          <article key={item.slug} id={item.slug} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setModal({ index: caseStudies.findIndex((c) => c.slug === item.slug) })}
              className="relative block w-full cursor-pointer overflow-hidden bg-paper-deep text-left"
              aria-label={`View details: ${item.title}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  loading={i < 3 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>
              <span className="absolute left-4 top-4 bg-ink/80 px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.16em] text-paper/85 uppercase backdrop-blur-sm">
                Reference application
              </span>
              <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-1 items-center justify-center border border-ink/15 bg-paper/92 text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden />
              </span>
            </button>
            <div className="flex flex-1 flex-col pt-5">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.64rem] font-semibold tracking-[0.16em] text-ink/45 uppercase">
                <span>{getCaseCategoryName(item.category)}</span>
                <span className="h-px w-4 bg-ink/25" aria-hidden />
                <span className="text-brass">{item.stoneType}</span>
              </p>
              <h3 className="mt-2.5 font-display text-[1.7rem] leading-[1.1]">
                <button
                  type="button"
                  onClick={() => setModal({ index: caseStudies.findIndex((c) => c.slug === item.slug) })}
                  className="cursor-pointer text-left transition-colors hover:text-brass"
                >
                  {item.title}
                </button>
              </h3>
              <p className="mb-5 mt-3 text-sm leading-relaxed text-ink/65">{item.description}</p>
              <button
                type="button"
                onClick={() => setModal({ index: caseStudies.findIndex((c) => c.slug === item.slug) })}
                className="mt-auto inline-flex cursor-pointer items-center gap-1.5 self-start border-t border-ink/10 pt-4 pr-2 text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:text-brass"
              >
                Project details
                <ArrowRight size={13} strokeWidth={1.7} aria-hidden />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Detail modal */}
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Application details: ${active.title}`}
          className="fixed inset-0 z-[110] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={closeModal}
        >
          <div
            className="animate-lightbox-in relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-y-auto bg-paper text-ink shadow-2xl sm:max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-paper/30 bg-ink/70 text-paper backdrop-blur-sm transition-colors hover:bg-paper hover:text-ink"
            >
              <X size={18} strokeWidth={1.6} aria-hidden />
            </button>

            <div className="relative bg-charcoal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.image}
                alt={active.alt}
                className="max-h-[46vh] w-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-ink/80 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.16em] text-paper/85 uppercase backdrop-blur-sm">
                Reference application · company profile
              </span>
            </div>

            <div className="grid gap-8 p-6 sm:p-9 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.64rem] font-semibold tracking-[0.16em] text-ink/45 uppercase">
                  <span>{getCaseCategoryName(active.category)}</span>
                  <span className="h-px w-4 bg-ink/25" aria-hidden />
                  <span className="text-brass">{active.stoneType}</span>
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,2.9rem)] leading-[1.04]">{active.title}</h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/70">{active.description}</p>
                <p className="mt-5 border-l-2 border-brass/70 pl-4 text-xs leading-relaxed text-ink/50">
                  This image is one of the selected cases (部分案例展示) in BaoTian&apos;s company profile. It illustrates
                  an application type rather than a named contract; project name, location and year can be requested from
                  our team.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact?intent=quote#inquiry" className="btn btn-dark btn-sm">
                    Request a similar look
                    <ArrowRight size={14} strokeWidth={1.7} aria-hidden />
                  </Link>
                  <Link href="/products" className="btn btn-outline btn-sm">
                    Browse materials
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="border border-ink/10 bg-[#f6f4ef] p-5 sm:p-6">
                  <p className="eyebrow eyebrow-no-line">Project details</p>
                  <dl className="mt-4 divide-y divide-ink/10">
                    {active.details.map((d) => (
                      <div key={d.label} className="py-3">
                        <dt className="text-[0.62rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">{d.label}</dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink/80">{d.value}</dd>
                      </div>
                    ))}
                    <div className="py-3">
                      <dt className="text-[0.62rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">Image source</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink/80">BaoTian company profile (2026), 部分案例展示</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {filtered.length > 1 ? (
              <div className="flex items-center justify-between border-t border-ink/10 px-5 py-3 sm:px-9">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex cursor-pointer items-center gap-2 text-[0.68rem] font-semibold tracking-[0.16em] text-ink/60 uppercase transition-colors hover:text-ink"
                >
                  <ChevronLeft size={15} strokeWidth={1.7} aria-hidden />
                  Previous
                </button>
                <span className="text-[0.68rem] tracking-[0.14em] text-ink/40 uppercase">
                  {modalPos >= 0 ? `${modalPos + 1} / ${filtered.length}` : ""}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex cursor-pointer items-center gap-2 text-[0.68rem] font-semibold tracking-[0.16em] text-ink/60 uppercase transition-colors hover:text-ink"
                >
                  Next
                  <ChevronRight size={15} strokeWidth={1.7} aria-hidden />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
