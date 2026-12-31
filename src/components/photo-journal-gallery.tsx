import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { LocaleContent } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface PhotoJournalGalleryProps {
  content: LocaleContent;
}

export function PhotoJournalGallery({ content }: PhotoJournalGalleryProps) {
  const { journal } = content;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % journal.items.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + journal.items.length) % journal.items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, journal.items.length]);

  const activePhoto = selectedIndex !== null ? journal.items[selectedIndex] : null;

  return (
    <section
      id="photo-journal"
      className="paper-grain scroll-mt-16 overflow-x-clip py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <RevealFrame variant="slide-down" className="mx-auto mb-16 max-w-2xl text-center">
          <p className="ui-track mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-teal">
            {journal.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal text-ink md:text-5xl">
            {journal.title}
          </h2>
          <p className="editorial-italic mt-4 font-serif text-sm italic text-muted md:text-base">
            {journal.intro}
          </p>
        </RevealFrame>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {journal.items.map((photo, index) => (
            <RevealFrame
              key={photo.id}
              variant={
                photo.span === 'wide'
                  ? 'curtain-up'
                  : photo.span === 'tall'
                  ? index % 2 === 0
                    ? 'slide-down'
                    : 'slide-up'
                  : index % 2 === 0
                  ? 'slide-left'
                  : 'slide-right'
              }
              delayMs={(index % 3) * 100}
              className={photo.span === 'wide' ? 'lg:col-span-2' : ''}
            >
              <figure
                className="group cursor-pointer"
                onClick={() => setSelectedIndex(index)}
              >
                <div className="overflow-hidden border border-ink/10 bg-sand p-2">
                  <div
                    className={`w-full overflow-hidden ${
                      photo.span === 'wide'
                        ? 'aspect-[16/10]'
                        : photo.span === 'tall'
                        ? 'aspect-[4/5]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                  <div>
                    <p className="ui-track font-sans text-[10px] uppercase tracking-[0.2em] text-terracotta">
                      {photo.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl text-ink transition-colors group-hover:text-teal">
                      {photo.title}
                    </h3>
                  </div>
                  <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
                    0{index + 1}
                  </span>
                </figcaption>
                <p className="editorial-italic mt-2.5 font-serif text-sm italic leading-relaxed text-muted">
                  {photo.story}
                </p>
              </figure>
            </RevealFrame>
          ))}
        </div>
      </div>

      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121617]/95 p-4 backdrop-blur-sm md:p-10"
        >
          <button
            type="button"
            aria-label={journal.closeAria}
            onClick={() => setSelectedIndex(null)}
            className="absolute right-5 top-5 text-ivory/80 transition-colors hover:text-ivory"
          >
            <X className="h-7 w-7" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label={journal.prevAria}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + journal.items.length) % journal.items.length
              );
            }}
            className="hidden p-3 text-ivory/75 transition-colors hover:text-ivory md:block"
          >
            <ChevronLeft className="h-8 w-8" strokeWidth={1.5} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-lightbox-in flex max-h-[90vh] max-w-4xl flex-col items-center gap-5"
          >
            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="max-h-[70vh] w-auto border border-ivory/15 object-contain"
            />
            <div className="max-w-xl text-center text-ivory">
              <p className="ui-track font-sans text-[10px] uppercase tracking-[0.24em] text-peach">
                {activePhoto.category} · 0{selectedIndex + 1}/0{journal.items.length}
              </p>
              <h3 className="mt-2 font-display text-2xl font-normal">
                {activePhoto.title}
              </h3>
              <p className="editorial-italic mt-2 font-serif text-sm italic leading-relaxed text-ivory/85">
                {activePhoto.story}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label={journal.nextAria}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % journal.items.length);
            }}
            className="hidden p-3 text-ivory/75 transition-colors hover:text-ivory md:block"
          >
            <ChevronRight className="h-8 w-8" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
