import { MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND_STATIC } from '../data/locales';

export type SocialChannel =
  | 'docmoc'
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'maps'
  | 'kakao'
  | 'telegram';

interface SocialMiniLinksProps {
  channels?: SocialChannel[];
  className?: string;
  itemClassName?: string;
  iconOnly?: boolean;
}

function DocMocMiniIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      {/* Minimalist coastal wave + rustic wood arch emblem */}
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 5.8c-2.6 2.1-3.4 4.7-3.4 6.7a3.4 3.4 0 0 0 6.8 0c0-2-.8-4.6-3.4-6.7Z" />
      <path d="M12 9.4v6.5" />
      <path d="M6.4 17c1.6-1 3.3-1 5.6 0 2.3 1 4 1 5.6 0" />
    </svg>
  );
}

function FacebookMiniIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramMiniIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokMiniIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const CHANNEL_CONFIG: Record<
  SocialChannel,
  { label: string; href: string; icon: () => JSX.Element }
> = {
  docmoc: {
    label: 'docmocbuffet',
    href: BRAND_STATIC.websiteHref,
    icon: DocMocMiniIcon,
  },
  facebook: {
    label: 'Facebook',
    href: BRAND_STATIC.facebookHref,
    icon: FacebookMiniIcon,
  },
  instagram: {
    label: 'Instagram',
    href: BRAND_STATIC.instagramHref,
    icon: InstagramMiniIcon,
  },
  tiktok: {
    label: 'TikTok',
    href: BRAND_STATIC.tiktokHref,
    icon: TikTokMiniIcon,
  },
  maps: {
    label: 'Maps',
    href: BRAND_STATIC.mapsHref,
    icon: () => <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />,
  },
  kakao: {
    label: 'KakaoTalk',
    href: BRAND_STATIC.kakaoHref,
    icon: () => <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />,
  },
  telegram: {
    label: 'Telegram',
    href: BRAND_STATIC.telegramHref,
    icon: () => <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />,
  },
};

export function SocialMiniLinks({
  channels = ['docmoc', 'instagram', 'tiktok', 'maps'],
  className = '',
  itemClassName = '',
  iconOnly = false,
}: SocialMiniLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      {channels.map((key) => {
        const item = CHANNEL_CONFIG[key];
        const Icon = item.icon;
        return (
          <a
            key={key}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            title={iconOnly ? item.label : undefined}
            aria-label={iconOnly ? item.label : undefined}
            className={`inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-terracotta ${itemClassName}`}
          >
            <Icon />
            {!iconOnly && <span>{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
