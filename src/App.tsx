import { useEffect, useState } from 'react';
import { CulinaryTriptychSection } from './components/culinary-triptych-section';
import { EditorialFooter } from './components/editorial-footer';
import { EditorialQuoteAndIntro } from './components/editorial-quote-and-intro';
import { FaqAccordionSection } from './components/faq-accordion-section';
import { GuestReviewsSection } from './components/guest-reviews-section';
import { InteractiveMenuSection } from './components/interactive-menu-section';
import { MicroStoriesSection } from './components/micro-stories-section';
import { NavigationHeader } from './components/navigation-header';
import { PhotoJournalGallery } from './components/photo-journal-gallery';
import { ReservationModal } from './components/reservation-modal';
import { SeaOriginStoriesSection } from './components/sea-origin-stories-section';
import { SplitGatewayHero } from './components/split-gateway-hero';
import { VisitUsOverlaySection } from './components/visit-us-overlay-section';
import { LOCALES } from './data/locales';
import type { Lang, MenuTabId } from './data/types';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeMenuTab, setActiveMenuTab] = useState<MenuTabId>('seafood');
  const [reserveOpen, setReserveOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const content = LOCALES[lang];

  useEffect(() => {
    document.documentElement.lang = content.htmlLang;
    document.title = content.pageTitle;
  }, [content.htmlLang, content.pageTitle]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectMenuTab = (tab: MenuTabId) => {
    setActiveMenuTab(tab);
    scrollToSection('menus');
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <NavigationHeader
        lang={lang}
        content={content}
        drawerOpen={drawerOpen}
        onSetDrawerOpen={setDrawerOpen}
        onSelectLang={setLang}
        onOpenReserve={() => setReserveOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <SplitGatewayHero
          lang={lang}
          content={content}
          onSelectLang={setLang}
          onExploreGarden={() => scrollToSection('sea-to-garden')}
          onOpenMenu={() => scrollToSection('menus')}
          onOpenReserve={() => setReserveOpen(true)}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={scrollToSection}
        />

        <EditorialQuoteAndIntro content={content} />

        <SeaOriginStoriesSection content={content} />

        <MicroStoriesSection
          content={content}
          onOpenReserve={() => setReserveOpen(true)}
        />

        <CulinaryTriptychSection
          content={content}
          onSelectMenuTab={handleSelectMenuTab}
          onOpenReserve={() => setReserveOpen(true)}
        />

        <InteractiveMenuSection
          content={content}
          activeTab={activeMenuTab}
          onChangeTab={setActiveMenuTab}
          onOpenReserve={() => setReserveOpen(true)}
        />

        <PhotoJournalGallery content={content} />

        <GuestReviewsSection content={content} />

        <VisitUsOverlaySection
          content={content}
          onOpenReserve={() => setReserveOpen(true)}
        />

        <FaqAccordionSection content={content} />
      </main>

      <EditorialFooter content={content} onNavigate={scrollToSection} />

      <ReservationModal
        open={reserveOpen}
        content={content}
        onClose={() => setReserveOpen(false)}
      />
    </div>
  );
}
