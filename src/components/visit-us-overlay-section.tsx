import { Clock, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { BRAND_STATIC } from '../data/locales';
import type { LocaleContent } from '../data/types';
import { SocialMiniLinks } from './social-mini-links';
import { RevealFrame } from './reveal-frame';

interface VisitUsOverlaySectionProps {
  content: LocaleContent;
  onOpenReserve: () => void;
}

export function VisitUsOverlaySection({
  content,
  onOpenReserve,
}: VisitUsOverlaySectionProps) {
  const { visit } = content;

  return (
    <section
      id="visit-us"
      className="relative scroll-mt-16 overflow-hidden py-20 md:py-32"
    >
      <img
        src="/images/space-wide-tiles.jpg"
        alt={visit.bgAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#172122]/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <RevealFrame variant="slide-left" delayMs={100} className="max-w-lg border border-ink/10 bg-ivory/95 p-8 shadow-sm backdrop-blur-md md:p-12">
          <p className="ui-track font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-terracotta">
            {visit.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-ink md:text-4xl">
            {visit.title}
          </h2>
          <p className="mt-4 font-serif text-[15px] leading-[1.8] text-muted">
            {visit.description}
          </p>

          <div className="my-7 h-px w-full bg-ink/15" />

          <div className="space-y-4 font-sans text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={1.6} />
              <div>
                <p className="ui-track text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                  {visit.addressLabel}
                </p>
                <p className="mt-0.5 font-medium text-ink">{content.address}</p>
                <p className="editorial-italic font-serif text-xs italic text-muted">
                  {content.addressNote}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={1.6} />
              <div>
                <p className="ui-track text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                  {visit.hoursLabel}
                </p>
                <p className="mt-0.5 font-medium text-ink">{content.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={1.6} />
              <div>
                <p className="ui-track text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                  {visit.hotlineLabel}
                </p>
                <a
                  href={BRAND_STATIC.primaryPhoneHref}
                  className="mt-0.5 inline-block font-medium text-teal transition-colors hover:text-terracotta"
                >
                  {BRAND_STATIC.hotlines.join(' – ')}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={1.6} />
              <div>
                <p className="ui-track text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                  Email
                </p>
                <a
                  href={BRAND_STATIC.emailHref}
                  className="mt-0.5 inline-block font-medium text-ink transition-colors hover:text-terracotta"
                >
                  {BRAND_STATIC.email}
                </a>
              </div>
            </div>
          </div>

          <SocialMiniLinks
            channels={['docmoc', 'facebook', 'instagram', 'tiktok', 'kakao', 'telegram']}
            className="mt-6 border-t border-ink/15 pt-5 font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-muted"
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenReserve}
              className="btn-editorial border-teal bg-teal text-ivory hover:border-terracotta hover:bg-terracotta"
            >
              {visit.reserve}
            </button>
            <a
              href={BRAND_STATIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="btn-editorial btn-editorial-dark"
            >
              <span>{visit.directions}</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </RevealFrame>
      </div>
    </section>
  );
}
