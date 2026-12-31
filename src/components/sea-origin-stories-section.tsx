import type { LocaleContent } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface SeaOriginStoriesSectionProps {
  content: LocaleContent;
}

export function SeaOriginStoriesSection({
  content,
}: SeaOriginStoriesSectionProps) {
  const { seaStories } = content;

  return (
    <section
      id="sea-to-garden"
      className="scroll-mt-16 overflow-x-clip border-t border-ink/10 bg-ivory py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <RevealFrame variant="slide-down" className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <p className="ui-track mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-ocean-teal">
            {seaStories.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal leading-tight text-ink md:text-5xl">
            {seaStories.title}
          </h2>
          <p className="mt-5 font-serif text-base leading-[1.85] text-muted md:text-lg">
            {seaStories.intro}
          </p>
        </RevealFrame>

        {/* 3-Chapter Coastal Micro-Story Spread with staggered editorial rhythm */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-9">
          {seaStories.items.map((item, idx) => (
            <RevealFrame
              key={item.chapter}
              variant={idx === 1 ? 'slide-down' : 'slide-up'}
              delayMs={idx === 0 ? 0 : idx === 1 ? 140 : 260}
              className={idx === 1 ? 'md:mt-12' : ''}
            >
              <article className="group flex flex-col">
                <div className="overflow-hidden border border-ink/10 bg-sand p-2">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                    />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <span className="editorial-italic font-display text-sm italic text-terracotta">
                    {item.chapter}
                  </span>
                  <span className="h-px w-6 bg-terracotta/50" />
                  <span className="ui-track font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-teal">
                    {item.timeStamp} · {item.label}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-normal leading-snug text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 font-serif text-[15px] leading-[1.8] text-muted">
                  {item.body}
                </p>

                <p className="editorial-italic mt-4 border-l border-ocean-teal/45 pl-3.5 font-serif text-xs italic leading-relaxed text-ink/75">
                  {item.caption}
                </p>
              </article>
            </RevealFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
