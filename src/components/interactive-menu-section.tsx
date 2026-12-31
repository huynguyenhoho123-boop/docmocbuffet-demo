import { useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import type { LocaleContent, MenuTabId } from '../data/types';
import { MenuPricingBar, type CurrencyMode } from './menu-pricing-bar';
import { MenuSheetLightbox } from './menu-sheet-lightbox';
import { RevealFrame } from './reveal-frame';

interface InteractiveMenuSectionProps {
  content: LocaleContent;
  activeTab: MenuTabId;
  onChangeTab: (tab: MenuTabId) => void;
  onOpenReserve: () => void;
}

export function InteractiveMenuSection({
  content,
  activeTab,
  onChangeTab,
  onOpenReserve,
}: InteractiveMenuSectionProps) {
  const { menu } = content;
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>('both');
  const [sheetOpen, setSheetOpen] = useState(false);

  const current = menu.tabs.find((t) => t.id === activeTab) ?? menu.tabs[0];

  return (
    <section
      id="menus"
      className="scroll-mt-16 overflow-x-clip border-y border-ink/10 bg-sand/55 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <RevealFrame variant="slide-down" className="mx-auto max-w-2xl text-center">
          <p className="ui-track mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-terracotta">
            {menu.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-normal text-ink md:text-5xl">
            {menu.title}
          </h2>
        </RevealFrame>

        <MenuPricingBar
          menu={menu}
          currencyMode={currencyMode}
          onChangeCurrency={setCurrencyMode}
          onOpenSheet={() => setSheetOpen(true)}
        />

        <div
          role="tablist"
          aria-label={menu.listAriaLabel}
          className="no-scrollbar mt-10 flex flex-wrap items-center justify-center gap-2 pb-2 md:gap-2.5"
        >
          {menu.tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onChangeTab(tab.id)}
                className={`ui-track shrink-0 border px-4 py-2.5 font-sans text-[10.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 md:px-5 md:py-3 md:text-[11px] ${
                  isActive
                    ? 'border-teal bg-teal text-ivory'
                    : 'border-ink/30 bg-transparent text-ink hover:border-teal hover:text-teal'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid items-start gap-10 border border-ink/10 bg-ivory p-6 md:grid-cols-12 md:gap-12 md:p-12">
          {/* Left media column: featured + optional paired real photo */}
          <div className="space-y-6 md:col-span-4">
            <figure key={`${activeTab}-primary`} className="animate-menu-photo-left">
              <div className="overflow-hidden border border-ink/10 bg-sand p-1.5">
                <div
                  className={`w-full overflow-hidden ${
                    current.secondaryImage ? 'aspect-[4/3]' : 'aspect-[3/4]'
                  }`}
                >
                  <img
                    src={current.featuredImage}
                    alt={current.featuredCaption || current.heading}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              {current.featuredCaption && (
                <figcaption className="editorial-italic mt-2 font-serif text-xs italic text-muted">
                  {current.featuredCaption}
                </figcaption>
              )}
            </figure>

            {current.secondaryImage && (
              <figure key={`${activeTab}-secondary`} className="animate-menu-photo-up">
                <div className="overflow-hidden border border-ink/10 bg-sand p-1.5">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={current.secondaryImage}
                      alt={current.secondaryCaption || current.heading}
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
                {current.secondaryCaption && (
                  <figcaption className="editorial-italic mt-2 font-serif text-xs italic text-muted">
                    {current.secondaryCaption}
                  </figcaption>
                )}
              </figure>
            )}

            <div className="ui-track flex items-center gap-2 border-t border-ink/10 pt-4 font-sans text-[10.5px] uppercase tracking-[0.14em] text-teal">
              <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              <span>{menu.unlimitedLabel}</span>
            </div>
          </div>

          {/* Right menu column */}
          <div key={`${activeTab}-dishes`} className="animate-menu-photo-up md:col-span-8">
            <h3 className="font-display text-2xl font-normal text-ink md:text-3xl">
              {current.heading}
            </h3>
            <p className="editorial-italic mt-3 font-serif text-sm italic leading-relaxed text-muted md:text-base">
              {current.intro}
            </p>
            <div className="my-7 h-px w-full bg-ink/15" />

            {activeTab === 'pricing' ? (
              <div className="space-y-6">
                {menu.pricingTiers.map((tier) => (
                  <div
                    key={tier.label}
                    className={`border p-6 transition-colors ${
                      tier.highlight
                        ? 'border-teal bg-teal/[0.04]'
                        : 'border-ink/15 bg-transparent'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h4 className="ui-track font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                        {tier.label}
                      </h4>
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        {(currencyMode === 'both' || currencyMode === 'vnd') && (
                          <span className="font-display text-2xl font-medium text-terracotta">
                            {tier.price}
                          </span>
                        )}
                        {(currencyMode === 'both' || currencyMode === 'usd') && (
                          <span
                            className={
                              currencyMode === 'usd'
                                ? 'font-display text-2xl font-medium text-teal'
                                : 'font-sans text-xs font-semibold text-teal'
                            }
                          >
                            {currencyMode === 'both' && tier.price !== tier.priceUsd
                              ? `/ ${tier.priceUsd}`
                              : currencyMode === 'usd'
                                ? tier.priceUsd
                                : ''}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mt-2.5 font-serif text-sm leading-relaxed text-muted">
                      {tier.note}
                    </p>
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6">
                  <p className="flex items-center gap-2 font-sans text-xs text-muted">
                    <Sparkles className="h-4 w-4 shrink-0 text-terracotta" strokeWidth={1.5} />
                    <span>{menu.pricingFootnote}</span>
                  </p>
                  <button
                    type="button"
                    onClick={onOpenReserve}
                    className="btn-editorial btn-editorial-dark"
                  >
                    {menu.reserveCta}
                  </button>
                </div>
              </div>
            ) : current.groups && current.groups.length > 0 ? (
              <div className="space-y-10">
                {current.groups.map((group) => (
                  <div key={group.title}>
                    <div className="mb-5 flex flex-wrap items-baseline gap-3 border-b border-terracotta/30 pb-2.5">
                      <h4 className="font-display text-xl font-medium text-teal md:text-[1.4rem]">
                        {group.title}
                      </h4>
                      {group.subtitle && (
                        <span className="ui-track font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-terracotta">
                          {group.subtitle}
                        </span>
                      )}
                    </div>

                    <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                      {group.items.map((dish) => (
                        <div key={dish.name} className="border-b border-ink/10 pb-4">
                          <div className="flex items-start justify-between gap-3">
                            <h5 className="ui-track font-sans text-[12.5px] font-semibold uppercase tracking-[0.06em] text-ink">
                              {dish.name}
                            </h5>
                            {dish.tag && (
                              <span className="ui-track shrink-0 border border-terracotta/50 px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.12em] text-terracotta">
                                {dish.tag}
                              </span>
                            )}
                          </div>
                          <p className="editorial-italic mt-1.5 font-serif text-sm italic leading-relaxed text-muted">
                            {dish.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {current.items.map((dish) => (
                  <div key={dish.name} className="border-b border-ink/10 pb-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="ui-track font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-ink">
                        {dish.name}
                      </h4>
                      {dish.tag && (
                        <span className="ui-track shrink-0 border border-terracotta/50 px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.12em] text-terracotta">
                          {dish.tag}
                        </span>
                      )}
                    </div>
                    <p className="editorial-italic mt-2 font-serif text-sm italic leading-relaxed text-muted">
                      {dish.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <MenuSheetLightbox
        open={sheetOpen}
        menu={menu}
        onClose={() => setSheetOpen(false)}
      />
    </section>
  );
}
