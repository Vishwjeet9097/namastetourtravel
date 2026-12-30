import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { DharmaWheel } from './DharmaWheel';
import { PageId } from '../../data/pages';

interface PageBannerProps {
  eyebrow: string;
  tibetan?: string;
  title: string;
  highlight?: string;
  subtitle: string;
  breadcrumb: string;
  onNavigateHome: (page: PageId) => void;
}

/**
 * Shared deep sacred teal + burnished gold header banner for inner pages,
 * matching the Home hero's palette, rotating Dharma Wheel, and typography.
 */
export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  tibetan,
  title,
  highlight,
  subtitle,
  breadcrumb,
  onNavigateHome,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-deep via-primary-dark to-primary border-b-2 border-gold/45 py-10 sm:py-18">
      {/* Single softly faded transparent Mahabodhi Temple illustration */}
      <img
        src="/assets/illus-mahabodhi-gold.png"
        alt=""
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none absolute right-8 lg:right-16 bottom-0 h-[94%] w-auto opacity-[0.16] illus-fade-vertical"
      />

      <div className="site-container relative z-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-3.5 sm:mb-5">
          <ol className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ivory/75">
            <li>
              <button
                type="button"
                onClick={() => onNavigateHome('home')}
                className="hover:text-gold-light transition-colors"
              >
                Home
              </button>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-gold/70" aria-hidden="true" />
            <li className="text-gold-light font-semibold" aria-current="page">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[680px]"
        >
          {/* Optically centered eyebrow + Tibetan accent */}
          <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3">
            <span className="inline-flex items-center justify-center shrink-0">
              <DharmaWheel className="w-5 h-5" color="#EBC34B" strokeWidth={4.2} />
            </span>
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-gold leading-none">
              {eyebrow}
            </span>
            {tibetan && (
              <>
                <span aria-hidden="true" className="inline-block w-1 h-1 rounded-full bg-gold/70" />
                <span className="font-tibetan text-[16px] text-gold-light/90 leading-[1.2] pt-[1px]">
                  {tibetan}
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-[26px] sm:text-[42px] font-bold uppercase tracking-[0.02em] text-ivory leading-[1.12] sm:leading-[1.1] mb-3 sm:mb-4">
            {title}{' '}
            {highlight && <span className="text-gold">{highlight}</span>}
          </h1>

          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-ivory/85 max-w-[60ch]">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
