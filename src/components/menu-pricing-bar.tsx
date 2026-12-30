import { FileText, Sparkles } from 'lucide-react';
import type { LocaleContent } from '../data/types';

export type CurrencyMode = 'both' | 'vnd' | 'usd';

interface MenuPricingBarProps {
  menu: LocaleContent['menu'];
  currencyMode: CurrencyMode;
  onChangeCurrency: (mode: CurrencyMode) => void;
  onOpenSheet: () => void;
}

export function MenuPricingBar({
  menu,
  currencyMode,
  onChangeCurrency,
  onOpenSheet,
}: MenuPricingBarProps) {
  const options: { id: CurrencyMode; label: string }[] = [
    { id: 'both', label: menu.currencyAllLabel },
    { id: 'vnd', label: menu.currencyVndLabel },
    { id: 'usd', label: menu.currencyUsdLabel },
  ];

  return (
    <div className="mt-10 border border-teal/25 bg-ivory p-5 md:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-teal">
          <Sparkles className="h-3.5 w-3.5 text-terracotta" strokeWidth={1.6} />
          <span className="ui-track">{menu.freePerksLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex border border-teal/35 bg-sand/40 p-0.5"
          >
            {options.map((option) => {
              const active = option.id === currencyMode;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeCurrency(option.id)}
                  className={`ui-track px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'bg-teal text-ivory'
                      : 'text-ink/75 hover:text-teal'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSheet}
            className="ui-track inline-flex items-center gap-1.5 border border-ink/30 px-3.5 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:bg-teal hover:text-ivory"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{menu.printableMenuCta}</span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {menu.pricingTiers.map((tier) => (
          <div
            key={tier.label}
            className={`flex flex-col justify-between border px-4 py-3.5 ${
              tier.highlight
                ? 'border-terracotta/55 bg-sand/55'
                : 'border-ink/10 bg-ivory'
            }`}
          >
            <p className="ui-track font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              {tier.label}
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              {(currencyMode === 'both' || currencyMode === 'vnd') && (
                <span className="font-display text-xl font-semibold text-terracotta md:text-2xl">
                  {tier.price}
                </span>
              )}
              {(currencyMode === 'both' || currencyMode === 'usd') && (
                <span
                  className={
                    currencyMode === 'usd'
                      ? 'font-display text-xl font-semibold text-teal md:text-2xl'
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
        ))}
      </div>

      <p className="editorial-italic mt-3.5 font-serif text-xs italic text-muted">
        {menu.usdRateNote}
      </p>
    </div>
  );
}
