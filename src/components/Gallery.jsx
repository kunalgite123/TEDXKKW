import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/eventData';
import Reveal from './Reveal';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      className="relative bg-[#F5F3EE] py-24 text-[#0A0A0A] sm:py-28"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#0A0A0A]/15 pb-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#E62B1E]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0A0A0A]/70">
              Gallery
            </span>
          </div>
          <h2
            id="gallery-heading"
            className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl"
          >
            Moments in monochrome.
          </h2>
        </div>

        <Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            {GALLERY_ITEMS.map((item, idx) => (
              <figure
                key={item.id}
                className={`group relative flex flex-col overflow-hidden bg-[#141414] ${item.span}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative block w-full flex-1 cursor-pointer overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B1E] ${item.aspect}`}
                  aria-label={`Inspect photo: ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>

                  <figcaption className="absolute inset-x-5 bottom-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-white/15 bg-[#0F0F0F]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <span className="font-display text-sm font-semibold">
                {activeItem.title}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-white hover:text-white"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) =>
                      (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-colors hover:border-[#E62B1E] hover:bg-[#E62B1E]"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-colors hover:border-[#E62B1E] hover:bg-[#E62B1E]"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
