import type { LocaleContent } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface EditorialQuoteAndIntroProps {
  content: LocaleContent;
}

export function EditorialQuoteAndIntro({ content }: EditorialQuoteAndIntroProps) {
  return (
    <section className="paper-grain relative overflow-x-clip py-24 md:py-36">
      <RevealFrame variant="slide-down" className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <p className="ui-track mb-7 font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-teal">
          {content.quote.eyebrow}
        </p>
        <p className="mx-auto max-w-3xl font-serif text-base leading-[1.95] text-ink/90 md:text-[1.22rem] md:leading-[1.95]">
          {content.quote.text}
        </p>
        <p className="editorial-italic mt-6 font-display text-xl italic text-teal md:text-2xl">
          {content.tagline}.
        </p>

        <div className="tile-divider my-12 md:my-16" aria-hidden="true">
          <span className="inline-block h-2.5 w-2.5 rotate-45 border border-terracotta/70" />
        </div>
      </RevealFrame>

      <RevealFrame variant="curtain-up" delayMs={140} className="mx-auto max-w-6xl px-5 md:px-10">
        <figure className="relative">
          <div className="overflow-hidden border border-ink/10 bg-sand p-2 md:p-3">
            <div className="aspect-[16/10] w-full overflow-hidden md:aspect-[16/9]">
              <img
                src="/images/food-grilled-prawns-oysters.jpg"
                alt={content.quote.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>
          <figcaption className="mt-5 flex flex-col items-center justify-between gap-2 text-center font-serif text-sm text-muted md:flex-row md:text-left">
            <span className="editorial-italic italic">{content.quote.caption}</span>
            <span className="ui-track font-sans text-[10px] uppercase tracking-[0.18em] text-teal">
              {content.quote.badge}
            </span>
          </figcaption>
        </figure>
      </RevealFrame>
    </section>
  );
}
