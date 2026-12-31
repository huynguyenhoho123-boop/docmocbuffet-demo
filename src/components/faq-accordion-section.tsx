import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { LocaleContent } from '../data/types';
import { RevealFrame } from './reveal-frame';

interface FaqAccordionSectionProps {
  content: LocaleContent;
}

export function FaqAccordionSection({ content }: FaqAccordionSectionProps) {
  const { faq } = content;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section id="faq" className="paper-grain scroll-mt-16 overflow-x-clip py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <RevealFrame variant="slide-down" className="mb-14 text-center">
          <p className="ui-track mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-teal">
            {faq.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal text-ink md:text-5xl">
            {faq.title}
          </h2>
        </RevealFrame>

        <div className="border-t border-ink/15">
          {faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <RevealFrame key={item.id} variant="slide-up" delayMs={idx * 60}>
                <div
                  className={`border-b transition-colors duration-300 ${
                    isOpen ? 'border-terracotta' : 'border-ink/15'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors"
                  >
                    <span
                      className={`font-display text-lg font-normal leading-snug transition-colors md:text-xl ${
                        isOpen ? 'text-terracotta' : 'text-ink hover:text-teal'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-terracotta' : 'text-ink/70'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={1.6} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.6} />
                      )}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-8 font-serif text-[15px] leading-[1.85] text-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealFrame>
            );
          })}
        </div>
      </div>
    </section>
  );
}
