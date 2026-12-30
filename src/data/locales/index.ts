import type { Lang, LanguageOption, LocaleContent } from '../types';
import { enContent } from './en';
import { jaContent } from './ja';
import { koContent } from './ko';
import { zhContent } from './zh';

export const BRAND_STATIC = {
  hotlines: ['0905 456 033', '0905 435 033'],
  messagingPhone: '090 2222 009',
  primaryPhoneHref: 'tel:0905456033',
  email: 'docmocbuffetvn@gmail.com',
  emailHref: 'mailto:docmocbuffetvn@gmail.com',
  zaloHref: 'https://zalo.me/0905456033',
  kakaoHref: 'http://qr.kakao.com/talk/HJyPCq.TaPRX1sgLf70wFQKwLgc-',
  telegramHref: 'https://t.me/+84902222009',
  instagramHref: 'https://www.instagram.com/docmocbuffet',
  facebookHref: 'https://www.facebook.com/docmocbuffet',
  tiktokHref: 'https://www.tiktok.com/@ngoc.ngoc6388',
  websiteHref: 'https://docmocbuffet.com/',
  mapsHref: 'https://maps.app.goo.gl/vQDzjRUot8tBhk6v5',
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'EN', ariaLabel: 'English' },
  { code: 'ja', label: '日本語', ariaLabel: 'Japanese' },
  { code: 'ko', label: '한국어', ariaLabel: 'Korean' },
  { code: 'zh', label: '中文', ariaLabel: 'Simplified Chinese' },
];

export const LOCALES: Record<Lang, LocaleContent> = {
  en: enContent,
  ja: jaContent,
  ko: koContent,
  zh: zhContent,
};
