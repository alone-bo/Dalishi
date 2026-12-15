"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import Lightbox, { type LightboxImage } from "@/components/common/Lightbox";

type ProductGalleryProps = {
  images: LightboxImage[];
  name: string;
};

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const current = images[active] ?? images[0];

  return (
    <div>
      <button
        type="button"
        onClick={() => setLightboxIndex(active)}
        aria-label={`Open larger image of ${name}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#f0ede7]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.alt}
          width={800}
          height={600}
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <span className="absolute left-4 top-4 bg-ink/80 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.16em] text-paper uppercase backdrop-blur-sm">
          Selected material swatch
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper/90 text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
          <Expand size={16} strokeWidth={1.6} aria-hidden />
        </span>
      </button>

      {images.length > 1 ? (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1} of ${name}`}
              aria-pressed={i === active}
              className={`overflow-hidden border bg-[#f0ede7] transition-colors ${
                i === active ? "border-ink" : "border-transparent hover:border-ink/30"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      <p className="mt-4 text-xs leading-relaxed text-ink/45">
        Image reproduced from BaoTian&apos;s 2026 company profile. Natural stone varies between blocks — actual slab
        appearance should be confirmed before ordering.
      </p>

      <Lightbox images={images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onIndexChange={setLightboxIndex} />
    </div>
  );
}
