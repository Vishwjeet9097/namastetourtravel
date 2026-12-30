import React from 'react';
import { motion } from 'framer-motion';
import { Compass, BookOpen } from 'lucide-react';
import { SITE_ASSETS } from '../../data/tours';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';
import { DharmaWheel } from '../ui/DharmaWheel';

interface HeroProps {
  onOpenAdvice: () => void;
  onExploreTours?: () => void;
}

/**
 * Rich Deep Sacred Teal + Temple Gold Hero showcasing Mahabodhi Temple,
 * Tibetan Om Mani Padme Hum script, and rotating golden Dharma Wheel motif.
 */
export const Hero: React.FC<HeroProps> = ({ onOpenAdvice, onExploreTours }) => {
  return (
    <section
      id="home"
      aria-label="Bodh Gaya hero banner"
      className="relative w-full min-h-[500px] sm:h-[600px] lg:h-[630px] flex items-center overflow-hidden bg-primary-deep"
    >
      {/* Background Photography */}
      <SafeImage
        src={SITE_ASSETS.hero}
        alt="Mahabodhi Temple spire rising beside a lotus reflection pool with monks walking in Bodh Gaya morning light"
        width={1920}
        height={1080}
        fallbackTitle="Mahabodhi Temple, Bodh Gaya"
        className="absolute inset-0 w-full h-full object-cover object-right"
      />

      {/* Deep Sacred Teal seamless left-to-right scrim */}
      <div className="hero-text-scrim absolute inset-0" aria-hidden="true" />
      <div
        className="sm:hidden absolute inset-0 bg-primary-deep/65"
        aria-hidden="true"
      />

      {/* Subtle Rotating Golden Dharma Wheel Watermark Accent */}
      <DharmaWheel
        className="hidden md:block absolute -left-24 top-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-[0.09] illus-fade pointer-events-none"
        color="#EBC34B"
        spin
      />

      {/* Gold top accent shimmer line */}
      <div
        className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold/65 to-transparent"
        aria-hidden="true"
      />

      {/* Hero Copy Content */}
      <div className="site-container relative z-10 w-full pt-12 pb-18 sm:py-0 sm:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[590px]"
        >
          {/* Tibetan Mantra Accent — optically center-aligned on one horizontal midline */}
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 mb-3.5 sm:mb-4">
            <span className="inline-flex items-center justify-center shrink-0">
              <DharmaWheel className="w-5 h-5 sm:w-7 sm:h-7" color="#EBC34B" strokeWidth={4} />
            </span>
            <span className="font-tibetan text-[16px] sm:text-[22px] text-gold leading-[1.2] inline-flex items-center pt-[2px]">
              ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ
            </span>
            <span
              aria-hidden="true"
              className="hidden min-[400px]:inline-block w-1.5 h-1.5 rounded-full bg-gold/75 shrink-0"
            />
            <span className="font-script italic text-[18px] sm:text-[24px] text-ivory leading-[1.1] inline-flex items-center">
              Om Mani Padme Hum
            </span>
          </div>

          <h1 className="font-display text-[28px] min-[400px]:text-[32px] sm:text-[46px] lg:text-[54px] font-bold uppercase tracking-[0.02em] text-ivory leading-[1.1] sm:leading-[1.08] mb-4 sm:mb-5 text-balance">
            BODH GAYA &amp; <span className="text-gold">THE SACRED</span> CIRCUIT
          </h1>

          <p className="text-[14px] sm:text-[15.5px] leading-[1.68] sm:leading-[1.7] text-ivory/90 max-w-[490px] mb-6 sm:mb-8 font-normal">
            Walk the enlightened ground beneath the Bodhi Tree where Siddhartha
            awakened. Journey through <strong className="text-gold-light font-semibold">Mahabodhi Temple</strong>,{' '}
            <strong className="text-gold-light font-semibold">Rajgir</strong>,{' '}
            <strong className="text-gold-light font-semibold">Nalanda</strong>, and 45+ global monasteries.
          </p>

          <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-3.5">
            <Button
              variant="gold"
              onClick={onExploreTours}
              className="w-full min-[420px]:w-auto px-6 sm:px-7 py-3.5 text-[11.5px] sm:text-[12px]"
            >
              <span>EXPLORE TOURS</span>
              <Compass className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button
              variant="outlineGold"
              onClick={onOpenAdvice}
              className="w-full min-[420px]:w-auto px-6 sm:px-7 py-3.5 text-[11.5px] sm:text-[12px]"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>PILGRIMAGE GUIDE</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
