import { useState } from 'react';
import { MapPin, Menu, Phone } from 'lucide-react';
import { BRAND_STATIC, LANGUAGE_OPTIONS } from '../data/locales';
import type { Lang, LocaleContent } from '../data/types';
import { SocialMiniLinks } from './social-mini-links';

interface SplitGatewayHeroProps {
  lang: Lang;
  content: LocaleContent;
  onSelectLang: (lang: Lang) => void;
  onExploreGarden: () => void;
  onOpenMenu: () => void;
  onOpenReserve: () => void;
  onOpenDrawer: () => void;
  onNavigate: (id: string) => void;
}

export function SplitGatewayHero({
  lang,
  content,
  onSelectLang,
  onExploreGarden,
  onOpenMenu,
  onOpenReserve,
  onOpenDrawer,
  onNavigate,
}: SplitGatewayHeroProps) {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  return (
    <section
      id="top"
      aria-label={content.brandName}
      className="relative w-full bg-ivory"
    >
      {/* Compact 50/50 Split Gateway echoing Joe's Stone Crab */}
      <div
        onMouseLeave={() => setHoveredSide(null)}
        className="relative grid w-full grid-cols-1 overflow-hidden bg-ocean-teal md:h-[70vh] md:min-h-[500px] md:max-h-[650px] md:grid-cols-2"
      >
        {/* Top-right overlay controls matching Joe's screenshot */}
        <div className="pointer-events-auto absolute right-3 top-3 z-30 flex items-center gap-2 md:right-7 md:top-6 md:gap-3">
          <button
            type="button"
            onClick={onOpenReserve}
            className="ui-track border border-ink/15 bg-ivory px-3.5 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-teal hover:bg-teal hover:text-ivory md:px-7 md:py-3 md:text-[11px]"
          >
            {content.nav.reserve}
          </button>
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={content.nav.menuOpen}
            className="flex h-9 w-9 items-center justify-center bg-ocean-teal/50 text-ivory backdrop-blur-[2px] transition-colors hover:bg-ivory hover:text-ink md:h-10 md:w-10"
          >
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Left 50% Panel: Uploaded Docmoc wood-and-wave artwork (unobstructed center logo) */}
        <button
          type="button"
          onClick={onExploreGarden}
          onMouseEnter={() => setHoveredSide('left')}
          className={`animate-gateway-left group relative flex h-[300px] w-full cursor-pointer flex-col items-center justify-end overflow-hidden text-center transition-all duration-700 ease-out focus:outline-none sm:h-[340px] md:h-full ${
            hoveredSide === 'right' ? 'brightness-[0.76]' : 'brightness-100'
          }`}
        >
          <img
            src="/images/gateway-left-docmoc.jpg"
            alt={content.gateway.leftAlt}
            className="absolute inset-0 h-full w-full object-cover object-[center_45%] transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:brightness-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102229]/75 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
          <span className="ui-track relative z-10 mb-5 translate-y-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/90 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:mb-7 md:text-[11px]">
            {content.gateway.leftHoverCta} →
          </span>
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-px -translate-x-1/2 bg-ivory/40 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[300px] z-20 h-px bg-ivory/40 sm:top-[340px] md:hidden"
        />

        {/* Right 50% Panel: Real crab & seafood platter from folder */}
        <button
          type="button"
          onClick={onOpenMenu}
          onMouseEnter={() => setHoveredSide('right')}
          className={`animate-gateway-right group relative flex h-[280px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden text-center transition-all duration-700 ease-out focus:outline-none sm:h-[320px] md:h-full ${
            hoveredSide === 'left' ? 'brightness-[0.76]' : 'brightness-100'
          }`}
        >
          <img
            src="/images/food-fresh-crabs.jpg"
            alt={content.gateway.rightAlt}
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.86] contrast-[1.04] transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:brightness-[0.94]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#172122]/30 via-[#172122]/40 to-[#172122]/60 transition-opacity duration-500 group-hover:opacity-90" />

          <div className="relative z-10 flex max-w-md flex-col items-center px-6">
            <span className="ui-track mb-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/90 drop-shadow-sm md:text-[11px]">
              {content.gateway.rightEyebrow}
            </span>
            <h1 className="break-keep font-display text-2xl font-semibold leading-tight tracking-wide text-ivory drop-shadow-md sm:text-3xl lg:text-[2.45rem]">
              {content.gateway.rightTitle}
            </h1>
            <div className="my-3 h-px w-12 bg-ivory/70" />
            <p className="editorial-italic font-serif text-xs italic tracking-wide text-ivory/95 drop-shadow sm:text-sm md:text-[15px]">
              {content.gateway.rightSubtitle}
            </p>
            <span className="ui-track mt-5 border border-ivory/80 bg-[#172122]/25 px-5 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-[2px] transition-colors duration-300 group-hover:border-ivory group-hover:bg-ivory group-hover:text-ocean-teal">
              {content.gateway.rightCta}
            </span>
          </div>
        </button>
      </div>

      {/* Slim warm-ivory utility bar right beneath the 50/50 split */}
      <div className="animate-gateway-up border-b border-ink/15 bg-ivory px-5 py-3.5 md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-sans text-[11px] text-muted lg:justify-start">
            <a
              href={BRAND_STATIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-teal"
            >
              <MapPin className="h-3.5 w-3.5 text-teal" strokeWidth={1.6} />
              <span>{content.address}</span>
            </a>
            <a
              href={BRAND_STATIC.primaryPhoneHref}
              className="flex items-center gap-1.5 font-medium text-teal transition-colors hover:text-terracotta"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{BRAND_STATIC.hotlines[0]}</span>
            </a>
            <SocialMiniLinks
              channels={['docmoc', 'facebook', 'instagram', 'tiktok']}
              className="hidden border-l border-ink/20 pl-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ink sm:flex"
            />
          </div>

          <div className="ui-track flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink md:gap-x-5">
            <button
              type="button"
              onClick={() => onNavigate('sea-to-garden')}
              className="transition-colors hover:text-terracotta"
            >
              {content.gateway.utilitySea}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('garden-stories')}
              className="transition-colors hover:text-terracotta"
            >
              {content.gateway.utilityStories}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menus')}
              className="transition-colors hover:text-terracotta"
            >
              {content.gateway.utilityMenu}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('visit-us')}
              className="transition-colors hover:text-terracotta"
            >
              {content.gateway.utilityVisit}
            </button>

            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center gap-2.5 sm:border-l sm:border-ink/20 sm:pl-4"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  aria-label={option.ariaLabel}
                  aria-pressed={lang === option.code}
                  onClick={() => onSelectLang(option.code)}
                  className={`transition-colors ${
                    lang === option.code
                      ? 'font-semibold text-teal underline underline-offset-4'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
