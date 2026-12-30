import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TOURS, Tour } from '../../data/tours';
import { SectionHeading } from '../ui/SectionHeading';
import { TourCard } from '../ui/TourCard';
import { MantraDivider } from '../ui/MantraDivider';
import { BUDDHIST_ARTWORK } from '../ui/BuddhistIcons';

interface FeaturedToursProps {
  onSelectTour: (tour: Tour) => void;
}

type FilterMode = 'all' | 'domestic' | 'international';

/**
 * Sacred Pilgrimage Destinations grid featuring Mahabodhi Temple, Rajgir,
 * Great Buddha Statue & Monasteries, and Nalanda–Vaishali.
 */
export const FeaturedTours: React.FC<FeaturedToursProps> = ({ onSelectTour }) => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [showFilters, setShowFilters] = useState(false);

  const visibleTours =
    filter === 'all' ? TOURS : TOURS.filter((t) => t.category === filter);

  return (
    <section
      id="tours"
      aria-label="Sacred Buddhist pilgrimage sites"
      className="relative overflow-hidden bg-ivory py-6 sm:py-12"
    >
      <img
        src={BUDDHIST_ARTWORK.bodhiLeafBronze}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="hidden md:block pointer-events-none select-none absolute -top-10 -right-12 w-[320px] h-auto opacity-[0.14] illus-fade rotate-[20deg]"
      />
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="SACRED PILGRIMAGE SITES"
          title="MAHABODHI, RAJGIR & BEYOND"
          className="mb-7 sm:mb-8"
          rightSlot={
            <button
              type="button"
              onClick={() => {
                if (showFilters) {
                  setFilter('all');
                  setShowFilters(false);
                } else {
                  setShowFilters(true);
                }
              }}
              className="group inline-flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[0.05em] text-ink hover:text-primary transition-colors whitespace-nowrap"
            >
              <span>{showFilters ? 'SHOW ALL SITES' : 'FILTER SITES'}</span>
              <ArrowRight
                className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          }
        />

        {showFilters && (
          <div
            className="flex flex-wrap items-center gap-2 mb-6"
            role="tablist"
            aria-label="Filter sacred sites by region"
          >
            {(
              [
                { id: 'all', label: 'All Sites (4)' },
                { id: 'domestic', label: 'Bodh Gaya Core (2)' },
                { id: 'international', label: 'Nearby Circuit (2)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full font-heading text-[11.5px] font-bold uppercase tracking-[0.04em] transition-colors ${
                  filter === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-sky-tint text-ink hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {visibleTours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex"
            >
              <TourCard tour={tour} onViewDetails={onSelectTour} />
            </motion.div>
          ))}
        </div>

        <MantraDivider label="Walk the Noble Eightfold Path" className="mt-10 sm:mt-12" />
      </div>
    </section>
  );
};
