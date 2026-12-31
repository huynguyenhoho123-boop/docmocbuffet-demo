import type { LocaleContent, MenuTabId } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface CulinaryTriptychSectionProps {
  content: LocaleContent;
  onSelectMenuTab: (tab: MenuTabId) => void;
  onOpenReserve: () => void;
}

export function CulinaryTriptychSection({
  content,
  onSelectMenuTab,
  onOpenReserve,
}: CulinaryTriptychSectionProps) {
  const { triptych } = content;

  return (
    <section
      id="culinary-journey"
      className="paper-grain scroll-mt-16 overflow-x-clip py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <RevealFrame variant="slide-down" className="mx-auto mb-16 max-w-2xl text-center md:mb-20">
          <p className="ui-track mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-teal">
            {triptych.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal text-ink md:text-5xl">
            {triptych.title}
          </h2>
          <p className="mt-5 font-serif text-base leading-relaxed text-muted">
            {triptych.subtitle}
          </p>
        </RevealFrame>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {triptych.cards.map((card, idx) => (
            <RevealFrame
              key={card.tabId}
              variant={idx === 0 ? 'slide-left' : idx === 1 ? 'slide-up' : 'slide-right'}
              delayMs={idx * 120}
            >
              <article className="group flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => onSelectMenuTab(card.tabId)}
                  className="w-full overflow-hidden border border-ink/10 bg-sand p-2 focus:outline-none"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </button>

                <h3 className="ui-track mt-6 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                  {card.title}
                </h3>
                <p className="editorial-italic mt-2 font-serif text-sm italic text-muted">
                  {card.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectMenuTab(card.tabId)}
                  className="btn-editorial btn-editorial-dark mt-5"
                >
                  {triptych.cta}
                </button>
              </article>
            </RevealFrame>
          ))}
        </div>

        <RevealFrame variant="slide-up" delayMs={160} className="mt-16 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onSelectMenuTab('seafood')}
            className="btn-editorial btn-editorial-dark"
          >
            {triptych.allMenus}
          </button>
          <button
            type="button"
            onClick={onOpenReserve}
            className="btn-editorial border-teal bg-teal text-ivory hover:border-terracotta hover:bg-terracotta"
          >
            {triptych.reserve}
          </button>
        </RevealFrame>
      </div>
    </section>
  );
}
