import { useState, type FormEvent } from 'react';
import { BRAND_STATIC } from '../data/locales';
import type { LocaleContent } from '../data/types';
import { SocialMiniLinks } from './social-mini-links';
import { RevealFrame } from './reveal-frame';

interface EditorialFooterProps {
  content: LocaleContent;
  onNavigate: (id: string) => void;
}

export function EditorialFooter({ content, onNavigate }: EditorialFooterProps) {
  const { footer } = content;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="overflow-x-clip">
      <section className="border-t border-ink/10 bg-beige py-14">
        <RevealFrame variant="slide-up" className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-10">
          <div>
            <h3 className="ui-track font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              {footer.newsletterTitle}
            </h3>
            <p className="editorial-italic mt-1 font-serif text-sm italic text-muted">
              {content.tagline}
            </p>
          </div>

          {subscribed ? (
            <p className="editorial-italic font-serif text-sm italic text-teal">
              {footer.newsletterSuccess}
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md border border-ink/35 bg-ivory"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footer.newsletterPlaceholder}
                className="w-full bg-transparent px-4 py-3 font-sans text-xs text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                className="ui-track shrink-0 border-l border-ink/35 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-teal hover:text-ivory"
              >
                {footer.newsletterSubmit}
              </button>
            </form>
          )}
        </RevealFrame>
      </section>

      <div className="bg-peach py-16 text-ink md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
          <RevealFrame variant="slide-up" delayMs={0}>
            <p className="font-display text-2xl font-semibold tracking-[0.16em] text-ocean-teal">
              {content.brandShortName}
            </p>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.24em] text-ink/70">
              Seafood &amp; Garden Buffet
            </p>
            <p className="mt-5 font-serif text-sm leading-relaxed text-ink/80">
              {footer.about}
            </p>
          </RevealFrame>

          <RevealFrame variant="slide-up" delayMs={80}>
            <h4 className="ui-track mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              {footer.exploreHeading}
            </h4>
            <ul className="space-y-2.5 font-serif text-sm text-ink/85">
              {content.nav.links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </RevealFrame>

          <RevealFrame variant="slide-up" delayMs={160}>
            <h4 className="ui-track mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              {footer.contactHeading}
            </h4>
            <div className="space-y-2.5 font-serif text-sm leading-relaxed text-ink/85">
              <p>
                <a
                  href={BRAND_STATIC.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-terracotta"
                >
                  {content.address}
                </a>
              </p>
              <p>{content.hours}</p>
              <p>
                <a
                  href={BRAND_STATIC.primaryPhoneHref}
                  className="font-medium text-ocean-teal hover:text-terracotta"
                >
                  {BRAND_STATIC.hotlines.join(' – ')}
                </a>
              </p>
              <p>
                <a
                  href={BRAND_STATIC.emailHref}
                  className="transition-colors hover:text-terracotta"
                >
                  {BRAND_STATIC.email}
                </a>
              </p>
              <p>{content.capacity}</p>
            </div>
          </RevealFrame>

          <RevealFrame variant="slide-up" delayMs={240}>
            <h4 className="ui-track mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              {footer.policiesHeading}
            </h4>
            <ul className="space-y-2.5 font-serif text-sm text-ink/85">
              {footer.policies.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <SocialMiniLinks
              channels={['docmoc', 'facebook', 'instagram', 'tiktok', 'kakao', 'telegram', 'maps']}
              className="mt-5 border-t border-ink/15 pt-4 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-ocean-teal"
            />
          </RevealFrame>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-ink/15 px-5 pt-6 text-center font-sans text-[11px] tracking-[0.06em] text-ink/70 md:flex md:items-center md:justify-between md:px-10 md:text-left">
          <p>{footer.copyright}</p>
          <p className="mt-2 italic md:mt-0">{content.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
