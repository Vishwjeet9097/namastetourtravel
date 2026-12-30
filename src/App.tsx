import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { TOURS, Tour } from './data/tours';
import { ServiceItem } from './data/services';
import { PageId, TourPackage } from './data/pages';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { BookingBar } from './components/sections/BookingBar';
import { StatsBar } from './components/sections/StatsBar';
import { FeaturedTours } from './components/sections/FeaturedTours';
import { FleetSection } from './components/sections/FleetSection';
import { SacredMantraSection } from './components/sections/SacredMantraSection';
import { EnlightenmentGuide } from './components/sections/EnlightenmentGuide';
import { DeferredGlobe } from './components/sections/DeferredGlobe';
import { Services } from './components/sections/Services';
import { NewsletterBanner } from './components/sections/NewsletterBanner';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloat } from './components/ui/WhatsAppFloat';
import { BookingPrefill } from './utils/whatsapp';
import { usePageSeo } from './hooks/usePageSeo';
import { RENEWAL_CONFIG, isRenewalNoticeDue } from './utils/renewalNotice';

// Lazy-load secondary pages & modals so initial home load issues far fewer parallel requests
const TourModal = React.lazy(() =>
  import('./components/ui/TourModal').then((m) => ({ default: m.TourModal })),
);
const AdviceModal = React.lazy(() =>
  import('./components/ui/AdviceModal').then((m) => ({ default: m.AdviceModal })),
);
const SearchModal = React.lazy(() =>
  import('./components/ui/SearchModal').then((m) => ({ default: m.SearchModal })),
);
const RenewalNoticeModal = React.lazy(() =>
  import('./components/ui/RenewalNoticeModal').then((m) => ({
    default: m.RenewalNoticeModal,
  })),
);
const ToursPage = React.lazy(() =>
  import('./components/pages/ToursPage').then((m) => ({ default: m.ToursPage })),
);
const AboutPage = React.lazy(() =>
  import('./components/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const TravelGuidePage = React.lazy(() =>
  import('./components/pages/TravelGuidePage').then((m) => ({ default: m.TravelGuidePage })),
);
const ContactPage = React.lazy(() =>
  import('./components/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);

const VALID_PAGES: PageId[] = ['home', 'tours', 'about', 'guide', 'contact'];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

const PageLoader: React.FC = () => (
  <div className="min-h-[420px] flex items-center justify-center bg-ivory text-primary font-heading text-[12px] font-bold uppercase tracking-[0.1em]">
    Loading Sacred Page...
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? getPageFromHash() : 'home',
  );
  const [activeTour, setActiveTour] = useState<Tour | null>(null);
  const [adviceOpen, setAdviceOpen] = useState(false);
  const [adviceTour, setAdviceTour] = useState<Tour | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [renewalOpen, setRenewalOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  usePageSeo(activePage);

  useEffect(() => {
    if (!isRenewalNoticeDue(RENEWAL_CONFIG.noticeDate)) return;
    const timer = window.setTimeout(() => {
      setRenewalOpen(true);
    }, RENEWAL_CONFIG.delayMs);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenTourById = (tourId: string) => {
    const found = TOURS.find((t) => t.id === tourId);
    if (found) setActiveTour(found);
  };

  const handleBookTour = (tour: Tour) => {
    setActiveTour(null);
    setBookingPrefill({
      category: 'Tour Packages',
      subject: tour.title,
    });
    setAdviceTour(tour);
    setAdviceOpen(true);
  };

  const handleOpenBooking = (prefill: BookingPrefill) => {
    setAdviceTour(null);
    setBookingPrefill(prefill);
    setAdviceOpen(true);
  };

  const handleInquirePackage = (pkg: TourPackage) => {
    setBookingPrefill({
      category: 'Tour Packages',
      subject: `${pkg.title} (${pkg.duration})`,
    });
    setAdviceTour({
      ...TOURS[0],
      id: pkg.id,
      title: `${pkg.title} (${pkg.duration})`,
    });
    setAdviceOpen(true);
  };

  const handleOpenAdvice = () => {
    setBookingPrefill(null);
    setAdviceTour(null);
    setAdviceOpen(true);
  };

  const handleSelectService = (service: ServiceItem) => {
    const label = `${service.titleLines[0]} ${service.titleLines[1]}`;
    const isCar = /car|transport|airport|transfer|cab/i.test(label);
    setBookingPrefill({
      category: isCar ? 'Transport' : 'Tour Packages',
      subject: label,
    });
    setAdviceTour({
      ...TOURS[0],
      id: service.id,
      title: label,
    });
    setAdviceOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <TopBar />
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAdvice={handleOpenAdvice}
        onSelectTourId={handleOpenTourById}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <Hero
              onExploreTours={() => navigateTo('tours')}
              onOpenAdvice={() => navigateTo('guide')}
            />
            <BookingBar onContinue={handleOpenBooking} />
            <StatsBar />
            <FeaturedTours onSelectTour={setActiveTour} />
            <FleetSection onBookVehicle={handleOpenBooking} />
            <SacredMantraSection />
            <EnlightenmentGuide />
            <DeferredGlobe onOpenTour={setActiveTour} />
            <Services onSelectService={handleSelectService} />
            <NewsletterBanner />
          </>
        )}

        {activePage !== 'home' && (
          <Suspense fallback={<PageLoader />}>
            {activePage === 'tours' && (
              <ToursPage
                onNavigate={navigateTo}
                onInquirePackage={handleInquirePackage}
              />
            )}
            {activePage === 'about' && (
              <AboutPage
                onNavigate={navigateTo}
                onOpenAdvice={handleOpenAdvice}
              />
            )}
            {activePage === 'guide' && (
              <TravelGuidePage onNavigate={navigateTo} />
            )}
            {activePage === 'contact' && (
              <ContactPage onNavigate={navigateTo} />
            )}
          </Suspense>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <WhatsAppFloat />

      {activeTour && (
        <Suspense fallback={null}>
          <TourModal
            tour={activeTour}
            onClose={() => setActiveTour(null)}
            onBook={handleBookTour}
          />
        </Suspense>
      )}
      {adviceOpen && (
        <Suspense fallback={null}>
          <AdviceModal
            open={adviceOpen}
            preselectedTour={adviceTour}
            bookingPrefill={bookingPrefill}
            onClose={() => setAdviceOpen(false)}
          />
        </Suspense>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelectTour={setActiveTour}
            onBookPrefill={handleOpenBooking}
          />
        </Suspense>
      )}
      {renewalOpen && (
        <Suspense fallback={null}>
          <RenewalNoticeModal
            open={renewalOpen}
            onClose={() => setRenewalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
