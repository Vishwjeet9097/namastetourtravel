import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Menu } from 'lucide-react';
import { NAV_LINKS } from '../../data/navLinks';
import { PageId } from '../../data/pages';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';
import { MobileDrawer } from './MobileDrawer';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
  onOpenAdvice: () => void;
  onSelectTourId: (tourId: string) => void;
}

/**
 * Sticky deep sacred teal navigation bar displaying the crisp transparent-background
 * white & gold Namasté Tour & Travels logo and 5-page navigation.
 */
export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenSearch,
  onOpenAdvice,
  onSelectTourId,
}) => {
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 12;

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('tours');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-primary-dark/98 border-b border-gold/25 transition-shadow duration-200 ${
          isScrolled ? 'shadow-nav' : ''
        }`}
      >
        <div className="site-container h-[66px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Transparent-BG Namasté Tour & Travels Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="shrink min-w-0 max-w-[132px] min-[400px]:max-w-[160px] sm:max-w-[185px] lg:max-w-[155px] xl:max-w-none focus-visible:rounded-lg py-1 cursor-pointer"
            aria-label="Go to Namasté Tour & Travels home page"
          >
            <Logo compact className="xl:hidden" />
            <Logo className="hidden xl:block" />
          </button>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-7 shrink-0"
          >
            {NAV_LINKS.map((link) => {
              const hasDropdown = Boolean(link.dropdown?.length);
              const isOpen = openDropdown === link.id;
              const isActive = activePage === link.page;

              if (!hasDropdown) {
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 font-heading text-[11.5px] xl:text-[12px] font-bold uppercase tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-gold'
                        : 'text-ivory/90 hover:text-gold-light'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold rounded-full"
                      />
                    )}
                  </button>
                );
              }

              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      onNavigate(link.page);
                      setOpenDropdown(null);
                    }}
                    className={`relative inline-flex items-center gap-1 py-2 font-heading text-[11.5px] xl:text-[12px] font-bold uppercase tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-gold' : 'text-ivory/90 hover:text-gold-light'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-gold' : 'text-gold-light/70'
                      }`}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold rounded-full"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full pt-2 w-64 z-50"
                    >
                      <div className="bg-primary-deep rounded-[12px] shadow-2xl border border-gold/30 py-2">
                        {link.dropdown?.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              if (item.tourId) {
                                onSelectTourId(item.tourId);
                              } else if (item.page) {
                                onNavigate(item.page);
                              }
                              setOpenDropdown(null);
                            }}
                            className="w-full text-left block px-4 py-2.5 text-[13px] font-medium text-ivory/90 hover:bg-primary hover:text-gold-light transition-colors cursor-pointer"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Controls: Search + Burnished Gold CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search sacred sites"
              className="w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 rounded-full inline-flex items-center justify-center text-ivory hover:bg-gold/15 hover:text-gold transition-colors shrink-0 cursor-pointer"
            >
              <Search className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={2.2} aria-hidden="true" />
            </button>

            <Button
              variant="gold"
              size="sm"
              className="hidden sm:inline-flex shrink-0"
              onClick={onOpenAdvice}
            >
              <span className="xl:hidden">BOOK</span>
              <span className="hidden xl:inline">BOOK / ENQUIRE</span>
            </Button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center text-ivory hover:bg-gold/15 hover:text-gold transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        activePage={activePage}
        onNavigate={(page) => {
          onNavigate(page);
          setDrawerOpen(false);
        }}
        onClose={() => setDrawerOpen(false)}
        expandedId={mobileExpanded}
        onToggleExpand={(id) =>
          setMobileExpanded((prev) => (prev === id ? null : id))
        }
        onOpenAdvice={onOpenAdvice}
        onSelectTourId={onSelectTourId}
      />
    </>
  );
};
