"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export default function FactoryGallery({ items }: { items: readonly GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const lightboxImages = items.map((i) => ({ src: i.src, alt: i.alt, caption: i.caption }));

  return (
    <>
      <div className="grid gap-4 md:grid-cols-12 md:gap-5">
        {items.map((item, i) => (
          <Reveal
            key={item.src}
            delay={i * 100}
            className={i === 0 ? "md:col-span-3" : i === 1 ? "md:col-span-5" : "md:col-span-4"}
          >
            <figure className="group">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open larger view: ${item.title}`}
                className="relative block w-full cursor-zoom-in overflow-hidden bg-paper-deep"
              >
                <div className={i === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={16} strokeWidth={1.6} aria-hidden />
                </span>
              </button>
              <figcaption className="mt-3">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink/50">{item.caption}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Lightbox images={lightboxImages} index={index} onClose={() => setIndex(null)} onIndexChange={setIndex} />
    </>
  );
}
