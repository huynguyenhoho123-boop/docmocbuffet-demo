import type { LocaleContent } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface MicroStoriesSectionProps {
  content: LocaleContent;
  onOpenReserve: () => void;
}

export function MicroStoriesSection({
  content,
  onOpenReserve,
}: MicroStoriesSectionProps) {
  const { gardenStories } = content;
  const { portrait, celebration } = gardenStories;

  return (
    <div id="garden-stories" className="scroll-mt-16 overflow-x-clip">
      <section className="overflow-x-clip bg-sand/70 py-20 md:py-28">
        <RevealFrame variant="slide-down" className="mx-auto max-w-3xl px-6 text-center">
          <p className="ui-track mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-terracotta">
            {gardenStories.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal leading-tight text-ink md:text-5xl">
            {gardenStories.title}
          </h2>
          <p className="mt-6 font-serif text-base leading-relaxed text-muted md:text-lg">
            {gardenStories.intro}
          </p>
        </RevealFrame>

        <div className="mx-auto mt-20 max-w-7xl space-y-24 px-5 md:mt-28 md:space-y-32 md:px-10">
          {gardenStories.items.map((story, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={story.id}
                className="grid items-center gap-10 md:grid-cols-12 md:gap-16"
              >
                <RevealFrame
                  variant={reverse ? 'slide-right' : 'slide-left'}
                  className={`md:col-span-7 ${reverse ? 'md:order-2' : 'md:order-1'}`}
                >
                  <div className="overflow-hidden border border-ink/10 bg-ivory p-2">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={story.image}
                        alt={story.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.035]"
                      />
                    </div>
                  </div>
                </RevealFrame>

                <RevealFrame
                  variant={reverse ? 'slide-left' : 'slide-right'}
                  delayMs={120}
                  className={`md:col-span-5 ${reverse ? 'md:order-1 md:pr-6' : 'md:order-2 md:pl-6'}`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="editorial-italic font-display text-sm italic text-terracotta">
                      {story.chapter}
                    </span>
                    <span className="h-px w-8 bg-terracotta/50" />
                    <span className="ui-track font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-teal">
                      {story.label}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-normal leading-[1.3] text-ink md:text-4xl">
                    {story.title}
                  </h3>
                  <p className="mt-6 font-serif text-[15.5px] leading-[1.85] text-muted">
                    {story.body}
                  </p>
                  <p className="ui-track mt-6 border-l border-terracotta/60 pl-4 font-sans text-xs uppercase tracking-[0.12em] text-ink/75">
                    {story.note}
                  </p>
                </RevealFrame>
              </article>
            );
          })}
        </div>
      </section>

      <section className="paper-grain overflow-x-clip py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <RevealFrame variant="slide-down" className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="editorial-italic font-display text-sm italic text-terracotta">
                {portrait.chapter}
              </span>
              <span className="h-px w-8 bg-terracotta/50" />
              <span className="ui-track font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-teal">
                {portrait.label}
              </span>
            </div>
            <h3 className="font-display text-3xl font-normal text-ink md:text-4xl">
              {portrait.title}
            </h3>
            <p className="mt-5 font-serif text-base leading-[1.85] text-muted">
              {portrait.body}
            </p>
          </RevealFrame>

          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            {portrait.frames.map((frame, i) => (
              <RevealFrame
                key={frame.image}
                variant={i === 0 ? 'curtain-down' : 'curtain-up'}
                delayMs={i === 1 ? 160 : 0}
                className={i === 1 ? 'md:mt-14' : ''}
              >
                <figure>
                  <div className="overflow-hidden border border-ink/10 bg-sand p-2">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={frame.image}
                        alt={frame.alt}
                        className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <figcaption className="editorial-italic mt-4 font-serif text-sm italic leading-relaxed text-muted">
                    {frame.caption}
                  </figcaption>
                </figure>
              </RevealFrame>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-x-clip bg-beige py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
          <RevealFrame variant="slide-left" className="md:col-span-6">
            <div className="overflow-hidden border border-ink/10 bg-ivory p-2">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={celebration.image}
                  alt={celebration.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.035]"
                />
              </div>
            </div>
          </RevealFrame>

          <RevealFrame variant="slide-up" delayMs={140} className="md:col-span-6 md:pl-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="editorial-italic font-display text-sm italic text-terracotta">
                {celebration.chapter}
              </span>
              <span className="h-px w-8 bg-terracotta/50" />
              <span className="ui-track font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-teal">
                {celebration.label}
              </span>
            </div>
            <h3 className="font-display text-3xl font-normal leading-[1.3] text-ink md:text-4xl">
              {celebration.title}
            </h3>
            <p className="mt-6 font-serif text-[15.5px] leading-[1.85] text-muted">
              {celebration.body}
            </p>
            <p className="ui-track mt-6 border-l border-teal/60 pl-4 font-sans text-xs uppercase tracking-[0.12em] text-ink/75">
              {celebration.note}
            </p>
            <div className="mt-9">
              <button
                type="button"
                onClick={onOpenReserve}
                className="btn-editorial btn-editorial-dark"
              >
                {celebration.cta}
              </button>
            </div>
          </RevealFrame>
        </div>
      </section>
    </div>
  );
}
