import { useEffect, useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { BRAND_STATIC, LANGUAGE_OPTIONS } from '../data/locales';
import type { Lang, LocaleContent } from '../data/types';
import { SocialMiniLinks } from './social-mini-links';

interface NavigationHeaderProps {
  lang: Lang;
  content: LocaleContent;
  drawerOpen: boolean;
  onSetDrawerOpen: (open: boolean) => void;
  onSelectLang: (lang: Lang) => void;
  onOpenReserve: () => void;
  onNavigate: (id: string) => void;
}

export function NavigationHeader({
  lang,
  content,
  drawerOpen,
  onSetDrawerOpen,
  onSelectLang,
  onOpenReserve,
  onNavigate,
}: NavigationHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleLinkClick = (id: string) => {
    onSetDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        aria-hidden={!scrolled}
        className={`fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-ivory py-3 text-ink shadow-[0_1px_0_rgba(35,31,29,0.04)] transition-all duration-500 ${
          scrolled
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0'
        }`}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 md:px-10">
          {/* Left column: Menu + vertical divider + compact icon-only social links */}
          <div className="flex items-center gap-3.5 justify-self-start md:gap-4">
            <button
              type="button"
              onClick={() => onSetDrawerOpen(true)}
              aria-label={content.nav.menuOpen}
              className="flex shrink-0 items-center gap-2.5 text-ink transition-opacity hover:opacity-70"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
              <span className="ui-track hidden font-sans text-[11px] font-medium uppercase tracking-[0.18em] sm:inline">
                {content.nav.menuWord}
              </span>
            </button>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-ink/20 md:inline-block"
            />
            <SocialMiniLinks
              channels={['docmoc', 'facebook', 'instagram', 'tiktok', 'maps']}
              iconOnly
              className="hidden gap-x-3 text-ink/75 md:flex"
            />
          </div>

          {/* Center column: Mathematically dead-center wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col items-center justify-self-center leading-none transition-opacity hover:opacity-80"
          >
            <span className="font-display text-base font-semibold tracking-[0.22em] md:text-xl">
              {content.brandShortName}
            </span>
            <span className="mt-1 hidden font-sans text-[9px] font-light uppercase tracking-[0.28em] text-muted sm:block">
              {content.brandSubtitle}
            </span>
          </a>

          {/* Right column: Language switcher + Reserve button */}
          <div className="flex shrink-0 items-center gap-3 justify-self-end md:gap-5">
            <div
              role="group"
              aria-label="Language selector"
              className="hidden items-center gap-2.5 font-sans text-[11px] font-medium md:flex"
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
                      ? 'text-teal underline underline-offset-4'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenReserve}
              className="ui-track border border-ink px-3.5 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-teal hover:bg-teal hover:text-ivory md:px-5 md:py-2.5 md:text-[11px]"
            >
              {content.nav.reserve}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="animate-drawer-in fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-ivory px-6 py-6 text-ink md:px-14 md:py-10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-6 select-none font-display text-[180px] font-light leading-none text-sand md:text-[320px]"
          >
            DM
          </span>

          <div className="relative z-10 flex items-center justify-between border-b border-ink/15 pb-5">
            <span className="font-display text-lg font-semibold tracking-[0.16em] text-teal">
              {content.brandName}
            </span>
            <button
              type="button"
              onClick={() => onSetDrawerOpen(false)}
              aria-label={content.nav.menuClose}
              className="ui-track flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-terracotta"
            >
              <span>{content.nav.closeLabel}</span>
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center gap-4 py-8 text-center md:gap-6">
            {content.nav.links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="font-display text-2xl font-normal tracking-wide text-ink transition-colors hover:text-terracotta md:text-3xl"
              >
                {link.label}
              </button>
            ))}

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 border-y border-ink/15 px-6 py-3 font-sans text-xs font-medium">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  aria-label={option.ariaLabel}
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

            <button
              type="button"
              onClick={() => {
                onSetDrawerOpen(false);
                onOpenReserve();
              }}
              className="btn-editorial btn-editorial-dark mt-2"
            >
              {content.nav.reserve}
            </button>
          </nav>

          <div className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-5 text-center font-sans text-xs text-muted md:flex-row md:text-left">
            <a
              href={BRAND_STATIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-teal"
            >
              <MapPin className="h-3.5 w-3.5 text-teal" />
              {content.address}
            </a>
            <SocialMiniLinks
              channels={['docmoc', 'facebook', 'instagram', 'tiktok', 'maps']}
              className="justify-center text-[11px] font-medium uppercase tracking-[0.14em] text-ink"
            />
            <a
              href={BRAND_STATIC.primaryPhoneHref}
              className="flex items-center gap-2 font-medium text-teal hover:text-terracotta"
            >
              <Phone className="h-3.5 w-3.5" />
              {BRAND_STATIC.hotlines.join(' · ')}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
