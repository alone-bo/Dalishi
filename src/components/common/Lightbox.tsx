"use client";

import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxImage = {
  src: string;
  alt: string;
  caption?: string;
};

type LightboxProps = {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export default function Lightbox({ images, index, onClose, onIndexChange }: LightboxProps) {
  const open = index !== null && index >= 0 && index < images.length;
  const total = images.length;

  const goPrev = useCallback(() => {
    if (index === null) return;
    onIndexChange((index - 1 + total) % total);
  }, [index, total, onIndexChange]);

  const goNext = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + 1) % total);
  }, [index, total, onIndexChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, goPrev, goNext]);

  if (!open || index === null) return null;
  const image = images[index];

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${image.alt}`}
      className="lightbox-backdrop fixed inset-0 z-[120] flex flex-col animate-fade-up"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-paper/80 md:px-8">
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em]">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="flex h-11 w-11 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20" onClick={(e) => e.stopPropagation()}>
        {total > 1 ? (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-paper/25 bg-ink/40 text-paper transition-colors hover:bg-paper hover:text-ink md:left-6 md:h-12 md:w-12"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
        ) : null}

        <figure key={image.src} className="animate-lightbox-in flex max-h-full flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[72vh] w-auto max-w-full object-contain shadow-2xl md:max-h-[76vh]"
          />
          <figcaption className="mt-4 max-w-2xl text-center text-sm text-paper/70">
            {image.caption ?? image.alt}
          </figcaption>
        </figure>

        {total > 1 ? (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-paper/25 bg-ink/40 text-paper transition-colors hover:bg-paper hover:text-ink md:right-6 md:h-12 md:w-12"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        ) : null}
      </div>
    </div>
  );

  // Portal to <body> so the viewer is never trapped inside a sticky/transformed
  // ancestor's stacking context (e.g. the product gallery column).
  return createPortal(overlay, document.body);
}
