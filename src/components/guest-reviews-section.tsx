import { ExternalLink, Star } from 'lucide-react';
import { BRAND_STATIC } from '../data/locales';
import type { LocaleContent } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface GuestReviewsSectionProps {
  content: LocaleContent;
}

export function GuestReviewsSection({ content }: GuestReviewsSectionProps) {
  const { reviews } = content;

  return (
    <section
      id="guest-reviews"
      className="scroll-mt-16 overflow-x-clip border-y border-ink/10 bg-sand/60 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <RevealFrame variant="slide-down" className="mx-auto mb-16 max-w-2xl text-center">
          <p className="ui-track mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-terracotta">
            {reviews.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal text-ink md:text-5xl">
            {reviews.title}
          </h2>
          <p className="editorial-italic mt-4 font-serif text-sm italic text-muted md:text-base">
            {reviews.subtitle}
          </p>
        </RevealFrame>

        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {reviews.items.map((review, i) => (
            <RevealFrame key={review.id} variant="slide-up" delayMs={i * 90}>
              <article className="flex h-full flex-col justify-between border border-ink/10 bg-ivory p-8 md:p-10">
                <div>
                  <div
                    className="mb-5 flex items-center gap-1 text-terracotta"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-terracotta text-terracotta"
                        strokeWidth={1.5}
                      />
                    ))}
                    <span className="ui-track ml-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                      {review.platform}
                    </span>
                  </div>

                  <blockquote className="editorial-italic font-serif text-[15.5px] italic leading-[1.85] text-ink">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="mt-7 flex flex-wrap items-end justify-between gap-3 border-t border-ink/10 pt-5">
                  <div>
                    <p className="font-display text-lg font-medium text-ink">
                      {review.author}
                    </p>
                    <p className="font-sans text-[11px] text-muted">
                      {review.origin}
                    </p>
                  </div>
                  <span className="ui-track border border-teal/35 px-2.5 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-teal">
                    {review.dishHighlight}
                  </span>
                </div>
              </article>
            </RevealFrame>
          ))}
        </div>

        <RevealFrame variant="slide-up" delayMs={180} className="mt-14 text-center">
          <a
            href={BRAND_STATIC.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial btn-editorial-dark"
          >
            <span>{reviews.googleLinkLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </RevealFrame>
      </div>
    </section>
  );
}
