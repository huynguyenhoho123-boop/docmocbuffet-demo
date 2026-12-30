export type Lang = 'en' | 'ja' | 'ko' | 'zh';

export type MenuTabId = 'seafood' | 'grill' | 'hot' | 'dessert' | 'pricing';

export interface LanguageOption {
  code: Lang;
  label: string;
  ariaLabel: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface StoryItem {
  id: string;
  chapter: string;
  label: string;
  title: string;
  body: string;
  note: string;
  image: string;
  imageAlt: string;
}

export interface SeaStoryItem {
  chapter: string;
  timeStamp: string;
  label: string;
  title: string;
  body: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface PortraitFrame {
  image: string;
  alt: string;
  caption: string;
}

export interface TriptychCard {
  tabId: MenuTabId;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface MenuDish {
  name: string;
  description: string;
  tag?: string;
}

export interface MenuGroup {
  title: string;
  subtitle?: string;
  items: MenuDish[];
}

export interface MenuCategory {
  id: MenuTabId;
  tabLabel: string;
  heading: string;
  intro: string;
  featuredImage: string;
  featuredCaption?: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  items: MenuDish[];
  groups?: MenuGroup[];
}

export interface PricingTier {
  label: string;
  price: string;
  priceUsd: string;
  note: string;
  highlight?: boolean;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  title: string;
  story: string;
  category: string;
  span?: 'wide' | 'tall' | 'normal';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  platform: string;
  quote: string;
  dishHighlight: string;
}

export interface LocaleContent {
  htmlLang: 'en' | 'ja' | 'ko' | 'zh-CN';
  pageTitle: string;
  brandName: string;
  brandShortName: string;
  brandSubtitle: string;
  tagline: string;
  address: string;
  addressNote: string;
  hours: string;
  capacity: string;
  nav: {
    menuWord: string;
    reserve: string;
    menuOpen: string;
    menuClose: string;
    closeLabel: string;
    drawerNote: string;
    links: NavLinkItem[];
  };
  gateway: {
    leftAlt: string;
    leftHoverCta: string;
    rightAlt: string;
    rightEyebrow: string;
    rightTitle: string;
    rightSubtitle: string;
    rightCta: string;
    utilitySea: string;
    utilityStories: string;
    utilityMenu: string;
    utilityVisit: string;
  };
  quote: {
    eyebrow: string;
    text: string;
    imageAlt: string;
    caption: string;
    badge: string;
  };
  seaStories: {
    eyebrow: string;
    title: string;
    intro: string;
    items: SeaStoryItem[];
  };
  gardenStories: {
    eyebrow: string;
    title: string;
    intro: string;
    items: StoryItem[];
    portrait: {
      chapter: string;
      label: string;
      title: string;
      body: string;
      frames: PortraitFrame[];
    };
    celebration: StoryItem & { cta: string };
  };
  triptych: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    allMenus: string;
    reserve: string;
    cards: TriptychCard[];
  };
  menu: {
    eyebrow: string;
    title: string;
    listAriaLabel: string;
    unlimitedLabel: string;
    pricingFootnote: string;
    reserveCta: string;
    currencyAllLabel: string;
    currencyVndLabel: string;
    currencyUsdLabel: string;
    usdRateNote: string;
    printableMenuCta: string;
    printableMenuTitle: string;
    page1Label: string;
    page2Label: string;
    freePerksLabel: string;
    tabs: MenuCategory[];
    pricingTiers: PricingTier[];
  };
  journal: {
    eyebrow: string;
    title: string;
    intro: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    items: GalleryPhoto[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    googleLinkLabel: string;
    items: ReviewItem[];
  };
  visit: {
    bgAlt: string;
    eyebrow: string;
    title: string;
    description: string;
    addressLabel: string;
    hoursLabel: string;
    hotlineLabel: string;
    directions: string;
    reserve: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  reservation: {
    closeAria: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    occasionLabel: string;
    occasions: { value: string; label: string }[];
    noteLabel: string;
    notePlaceholder: string;
    zaloCta: string;
    submitCta: string;
    successTitle: string;
    successBody: (params: {
      name: string;
      phone: string;
      guests: string;
      time: string;
      date: string;
    }) => string;
    doneCta: string;
  };
  footer: {
    newsletterTitle: string;
    newsletterPlaceholder: string;
    newsletterSubmit: string;
    newsletterSuccess: string;
    about: string;
    exploreHeading: string;
    contactHeading: string;
    policiesHeading: string;
    policies: string[];
    copyright: string;
  };
}
