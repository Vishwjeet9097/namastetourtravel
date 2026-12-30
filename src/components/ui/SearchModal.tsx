import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  MapPin,
  ArrowRight,
  CarFront,
  Compass,
  Clock,
  Users,
  MessageCircle,
} from 'lucide-react';
import { TOURS, Tour } from '../../data/tours';
import { TOUR_PACKAGES } from '../../data/pages';
import { FLEET_VEHICLES } from '../../data/fleet';
import { SafeImage } from './SafeImage';
import { Button } from './Button';
import {
  BUDDHIST_ARTWORK,
  LotusBlossomIcon,
} from './BuddhistIcons';
import { BookingPrefill } from '../../utils/whatsapp';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTour: (tour: Tour) => void;
  onBookPrefill?: (prefill: BookingPrefill) => void;
}

type SearchTab = 'all' | 'sites' | 'packages' | 'fleet';

const QUICK_CHIPS = [
  'Mahabodhi',
  'Rajgir',
  'Innova SUV',
  'Nalanda',
  'Tempo Traveller',
  'Buddhist Circuit',
];

/**
 * Spacious, premium sacred sanctuary search modal spanning up to 1040px wide
 * with blurred backdrop, category filters, and unified results across Sacred Sites,
 * Tour Packages, and Private Cars & Fleet.
 */
export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectTour,
  onBookPrefill,
}) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveTab('all');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const matchingSites = TOURS.filter(
    (t) =>
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.badgeLabel.toLowerCase().includes(q),
  );

  const matchingPackages = TOUR_PACKAGES.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.route.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q),
  );

  const matchingFleet = FLEET_VEHICLES.filter(
    (v) =>
      !q ||
      v.name.toLowerCase().includes(q) ||
      v.models.toLowerCase().includes(q) ||
      v.idealFor.toLowerCase().includes(q) ||
      v.routes.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q),
  );

  const showSites = activeTab === 'all' || activeTab === 'sites';
  const showPackages = activeTab === 'all' || activeTab === 'packages';
  const showFleet = activeTab === 'all' || activeTab === 'fleet';

  const totalCount =
    (showSites ? matchingSites.length : 0) +
    (showPackages ? matchingPackages.length : 0) +
    (showFleet ? matchingFleet.length : 0);

  const handleBookFromSearch = (prefill: BookingPrefill) => {
    onClose();
    if (onBookPrefill) {
      onBookPrefill(prefill);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-primary-deep/68 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Search sacred sites, tour packages, and cars"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1040px] max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-ivory rounded-[18px] sm:rounded-[24px] overflow-hidden border border-gold/55 shadow-[0_32px_90px_rgba(4,40,44,0.68)]"
      >
        {/* Sacred Teal Header with Large Search Bar */}
        <header className="relative shrink-0 overflow-hidden bg-gradient-to-r from-primary-deep via-primary-dark to-primary border-b-2 border-gold/55 px-5 sm:px-8 pt-5 pb-4 text-ivory">
          <img
            src={BUDDHIST_ARTWORK.lotusGold}
            alt=""
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute right-20 bottom-0 w-[260px] h-auto opacity-[0.12] illus-fade-wide"
          />

          <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
            <div>
              <p className="font-heading text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold">
                Explore &amp; Book
              </p>
              <h2 className="font-display text-[20px] sm:text-[24px] font-bold uppercase text-ivory leading-tight">
                Search Sites, Tours &amp; Cars
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search dialog"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-deep/75 border border-gold/55 text-gold-light hover:bg-gold hover:text-primary-deep font-heading text-[11px] font-bold uppercase tracking-[0.06em] transition-colors shrink-0 cursor-pointer"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative z-10 flex items-center gap-3 bg-white rounded-[14px] px-4 py-3 border-2 border-gold/60 shadow-lg">
            <Search className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Mahabodhi Temple, Rajgir, Innova SUV, Tempo Traveller, Buddhist Circuit..."
              className="flex-1 text-[15px] text-ink placeholder:text-muted/80 bg-transparent focus:outline-none min-w-0"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[11px] font-heading font-bold uppercase text-muted hover:text-primary px-2 py-1 rounded-md cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Tabs + Quick Suggestion Chips */}
          <div className="relative z-10 mt-3.5 sm:mt-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex flex-nowrap overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap gap-1.5 max-w-full" role="tablist" aria-label="Search categories">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'sites', label: `Sacred Sites (${matchingSites.length})` },
                  { id: 'packages', label: `Tour Packages (${matchingPackages.length})` },
                  { id: 'fleet', label: `Private Cars (${matchingFleet.length})` },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-1.5 rounded-full font-heading text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-gold text-primary-deep'
                        : 'bg-white/10 text-ivory/85 border border-gold/25 hover:border-gold/65'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {!q && (
              <div className="hidden lg:flex items-center gap-1.5">
                <span className="text-[10.5px] uppercase tracking-[0.08em] text-gold-light/75 font-heading font-bold mr-1">
                  Try:
                </span>
                {QUICK_CHIPS.slice(0, 4).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-2.5 py-1 rounded-full bg-primary-deep/60 border border-gold/30 text-[11px] text-gold-light hover:bg-gold hover:text-primary-deep transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Scrollable Warm-Ivory Results Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-7 space-y-5 sm:space-y-7">
          {totalCount === 0 ? (
            <div className="py-14 text-center space-y-3">
              <Compass className="w-10 h-10 text-gold-dark mx-auto opacity-80" aria-hidden="true" />
              <p className="font-display text-[20px] font-bold uppercase text-ink">
                No Results Found
              </p>
              <p className="text-[14px] text-muted max-w-[420px] mx-auto">
                No matches for &ldquo;{query}&rdquo;. Try one of the quick suggestions below or message us directly on WhatsApp.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-3 py-1.5 rounded-full bg-white border border-line hover:border-gold text-[12px] font-semibold text-primary cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Sacred Sites Grid */}
              {showSites && matchingSites.length > 0 && (
                <div>
                  <h3 className="font-heading text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-gold-dark mb-3">
                    Sacred Sites &amp; Heritage Guides
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {matchingSites.map((tour) => (
                      <button
                        key={tour.id}
                        type="button"
                        onClick={() => {
                          onSelectTour(tour);
                          onClose();
                        }}
                        className="group bg-white rounded-[14px] sm:rounded-[16px] border border-line hover:border-gold shadow-sm hover:shadow-card p-2.5 sm:p-3 flex items-center gap-3 sm:gap-4 text-left transition-all cursor-pointer"
                      >
                        <SafeImage
                          src={tour.image}
                          alt={tour.alt}
                          fallbackTitle={tour.title}
                          className="w-16 h-16 sm:w-24 sm:h-20 rounded-[10px] sm:rounded-[12px] object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-heading font-extrabold uppercase tracking-[0.06em] text-gold-dark">
                            {tour.badgeLabel}
                          </span>
                          <p className="font-heading text-[13.5px] font-extrabold uppercase text-ink truncate group-hover:text-primary mt-0.5">
                            {tour.title}
                          </p>
                          <p className="text-[12px] text-muted flex items-center gap-1 mt-1 truncate">
                            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                            <span className="truncate">{tour.location}</span>
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tour Packages Grid */}
              {showPackages && matchingPackages.length > 0 && (
                <div>
                  <h3 className="font-heading text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-gold-dark mb-3">
                    Curated Tour Packages
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {matchingPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="bg-white rounded-[14px] sm:rounded-[16px] border border-line hover:border-gold shadow-sm p-2.5 sm:p-3.5 flex items-center gap-3 sm:gap-4 transition-all"
                      >
                        <SafeImage
                          src={pkg.image}
                          alt={pkg.alt}
                          fallbackTitle={pkg.title}
                          className="w-16 h-16 sm:w-24 sm:h-20 rounded-[10px] sm:rounded-[12px] object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-heading font-bold uppercase tracking-[0.06em] text-accent-green">
                            {pkg.categoryLabel}
                          </p>
                          <p className="font-heading text-[13.5px] font-extrabold uppercase text-ink truncate mt-0.5">
                            {pkg.title}
                          </p>
                          <p className="text-[11.5px] text-muted flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3 text-gold-dark shrink-0" aria-hidden="true" />
                            <span className="truncate">{pkg.duration}</span>
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              handleBookFromSearch({
                                category: 'Tour Packages',
                                subject: `${pkg.title} (${pkg.duration})`,
                              })
                            }
                            className="mt-2 inline-flex items-center gap-1 font-heading text-[10.5px] font-extrabold uppercase text-primary hover:text-gold-dark cursor-pointer"
                          >
                            <MessageCircle className="w-3 h-3" aria-hidden="true" />
                            <span>Book / Enquire</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Private Cars & Fleet Grid */}
              {showFleet && matchingFleet.length > 0 && (
                <div>
                  <h3 className="font-heading text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-gold-dark mb-3">
                    Private Cars &amp; Transport Fleet
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {matchingFleet.map((car) => (
                      <button
                        key={car.id}
                        type="button"
                        onClick={() =>
                          handleBookFromSearch({
                            category: 'Transport',
                            subject: `${car.name} — ${car.models}`,
                            vehicle: `${car.name} (${car.models})`,
                            pickupCity: 'Gaya / Bodh Gaya',
                          })
                        }
                        className="group bg-white rounded-[16px] border border-line hover:border-gold shadow-sm hover:shadow-card p-4 flex items-center gap-4 text-left transition-all cursor-pointer"
                      >
                        <span className="w-12 h-12 rounded-[12px] bg-primary-dark text-gold inline-flex items-center justify-center shrink-0 border border-gold/45">
                          <CarFront className="w-6 h-6" aria-hidden="true" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-heading text-[13.5px] font-extrabold uppercase text-ink group-hover:text-primary truncate">
                            {car.name}
                          </p>
                          <p className="text-[12px] font-semibold text-gold-dark truncate">
                            {car.models}
                          </p>
                          <p className="text-[11.5px] text-muted flex items-center gap-1.5 mt-0.5 truncate">
                            <Users className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
                            <span>{car.seats} · {car.routes}</span>
                          </p>
                        </div>
                        <span className="px-3 py-1.5 rounded-full bg-primary-dark text-gold-light font-heading text-[10px] font-bold uppercase whitespace-nowrap shrink-0">
                          Enquire
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sacred Teal Footer */}
        <footer className="shrink-0 bg-primary-deep border-t-2 border-gold/55 px-4 sm:px-8 py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-ivory">
          <div className="flex items-center gap-2 text-gold-light text-[11.5px] sm:text-[12px]">
            <LotusBlossomIcon className="w-4 h-4 text-gold shrink-0" />
            <span>
              Showing <strong className="text-gold tabular-nums">{totalCount}</strong> results<span className="hidden sm:inline"> · Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-bold">ESC</kbd> to close</span>
            </span>
          </div>
          <Button
            variant="gold"
            size="sm"
            onClick={() =>
              handleBookFromSearch({
                category: 'Transport',
                subject: query.trim() || 'Private Car / Pilgrimage Enquiry',
              })
            }
            className="w-full sm:w-auto"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="min-[440px]:hidden">BOOK ON WHATSAPP</span>
            <span className="hidden min-[440px]:inline">BOOK / ENQUIRE ON WHATSAPP</span>
          </Button>
        </footer>
      </div>
    </div>
  );
};
