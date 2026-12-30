import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES, ServiceItem } from '../../data/services';
import { SITE_ASSETS } from '../../data/tours';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from '../ui/ServiceCard';
import { SafeImage } from '../ui/SafeImage';
import {
  BUDDHIST_ARTWORK,
  BhikkhuMeditatingIcon,
  LotusBlossomIcon,
  PrayerMalaIcon,
  SacredStupaIcon,
  SingingBowlIcon,
} from '../ui/BuddhistIcons';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

const SACRED_SYMBOLS = [
  { label: 'Chanting Mala', icon: PrayerMalaIcon },
  { label: 'Singing Bowl', icon: SingingBowlIcon },
  { label: 'Bhikkhu Meditation', icon: BhikkhuMeditatingIcon },
  { label: 'Sacred Lotus', icon: LotusBlossomIcon },
  { label: 'Peace Stupa', icon: SacredStupaIcon },
];

/**
 * Services / Visitor Essentials band in warm sunlit ivory & sandstone tint
 * fading into the golden singing bowl, lotus, and Bodhi leaves photograph,
 * accented with golden skeleton Bodhi leaf & sacred symbol strip.
 */
export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      aria-label="Visitor guide and monasteries"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4ECE0] via-[#F2E9DA] to-[#EADFC8] pt-10 sm:pt-16 pb-24 sm:pb-32"
    >
      {/* Single softly faded transparent Bodhi Tree & monks illustration */}
      <img
        src={BUDDHIST_ARTWORK.monksBodhiTeal}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="hidden lg:block pointer-events-none select-none absolute -left-10 bottom-2 w-[360px] h-auto opacity-[0.07] illus-fade"
      />

      <div
        className="hidden md:block absolute top-0 right-0 bottom-0 w-[55%] lg:w-[46%] pointer-events-none select-none"
        aria-hidden="true"
      >
        <SafeImage
          src={SITE_ASSETS.servicesSuitcase}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-right"
        />
        <div className="services-left-scrim absolute inset-0" />
      </div>

      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="VISITOR GUIDE & MONASTERIES"
          title="COMPLETE PILGRIMAGE ESSENTIALS"
          className="mb-7 sm:mb-9"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 max-w-[820px]">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ServiceCard service={service} onSelect={onSelectService} />
            </motion.div>
          ))}
        </div>

        {/* Subtle Sacred Buddhist Elements Strip */}
        <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3 max-w-[820px]">
          {SACRED_SYMBOLS.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/75 border border-gold/40 text-primary shadow-sm"
            >
              <Icon className="w-4 h-4 text-gold-dark shrink-0" />
              <span className="font-heading text-[10.5px] font-bold uppercase tracking-[0.06em]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
