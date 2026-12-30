import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Compass,
  CarFront,
  PlaneLanding,
} from 'lucide-react';
import { TOP_BAR_INFO } from '../../data/navLinks';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BUDDHIST_ARTWORK } from '../ui/BuddhistIcons';
import { getLaunchCountdown, LaunchCountdown } from '../../utils/launchGate';

interface ComingSoonPageProps {
  onLaunch: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Compass,
    title: 'Buddhist Circuit Tours',
    subtitle: 'Bodh Gaya · Rajgir · Nalanda',
  },
  {
    icon: CarFront,
    title: 'Private AC Fleet',
    subtitle: 'Sedans · Crysta · Tempo',
  },
  {
    icon: PlaneLanding,
    title: 'Gaya Airport Desk',
    subtitle: '24/7 Pickups & Guides',
  },
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Theme-matched New Year 2027 Coming Soon portal.
 * Displays comfortably inside 100vh on desktop while breathing naturally as a
 * scrollable editorial showcase on mobile. Auto-launches 1 Jan 2027 00:00 IST.
 */
export const ComingSoonPage: React.FC<ComingSoonPageProps> = ({ onLaunch }) => {
  const [countdown, setCountdown] = useState<LaunchCountdown>(() =>
    getLaunchCountdown(),
  );

  useEffect(() => {
    const tick = () => {
      const next = getLaunchCountdown();
      setCountdown(next);
      if (next.isLive) {
        onLaunch();
      }
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [onLaunch]);

  const whatsappUrl = buildWhatsAppUrl(
    'Namasté! I visited your New Year 2027 Coming Soon portal and would like to enquire about Bodh Gaya tours or private car booking.',
  );

  const timeUnits = [
    { label: 'Days', value: pad2(countdown.days) },
    { label: 'Hours', value: pad2(countdown.hours) },
    { label: 'Minutes', value: pad2(countdown.minutes) },
    { label: 'Seconds', value: pad2(countdown.seconds) },
  ];

  return (
    <div className="relative min-h-[100svh] lg:h-[100dvh] w-full overflow-x-hidden lg:overflow-hidden bg-primary-deep text-ivory flex flex-col justify-between">
      {/* Full-Bleed Mahabodhi Temple Sunrise Background */}
      <img
        src="/src/assets/images/hero_mahabodhi_temple_1797867022233.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-38"
      />

      {/* Rich Sacred Teal Vignette Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,59,64,0.74)_0%,rgba(4,40,44,0.93)_62%,rgba(2,24,27,0.98)_100%)]"
      />

      {/* Subtle Ambient Gold Aura & Rotating Mandala Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:w-[600px] sm:h-[600px] lg:w-[680px] lg:h-[680px] rounded-full border border-dashed border-gold/16 dharma-spin-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 lg:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-[radial-gradient(circle,rgba(235,195,75,0.12)_0%,transparent_68%)]"
      />

      {/* Subtle Gold Lotus & Monks Watermarks */}
      <img
        src={BUDDHIST_ARTWORK.lotusGold}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-4 right-6 w-[200px] lg:w-[245px] h-auto opacity-[0.09] illus-fade-wide"
      />
      <img
        src={BUDDHIST_ARTWORK.monksBodhiGold}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-4 left-6 w-[180px] lg:w-[220px] h-auto opacity-[0.08] illus-fade-wide"
      />

      {/* Outer Temple Gold Frame Hairline (scrolls with page on mobile, fixed frame on desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute lg:fixed inset-2.5 sm:inset-3.5 rounded-[18px] sm:rounded-[22px] border border-gold/25 z-20"
      />

      {/* Top Brand Header */}
      <header className="relative z-10 shrink-0 w-full px-6 sm:px-8 pt-10 sm:pt-8 lg:pt-6 flex flex-col items-center text-center gap-2.5 lg:gap-1.5">
        <motion.img
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          src="/assets/namaste-logo-transparent.png"
          alt="Namasté Tour & Travels"
          className="h-11 sm:h-12 lg:h-[46px] w-auto max-w-[74vw] object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        />
        <p className="inline-flex items-center gap-1.5 font-body text-[11px] lg:text-[10px] font-medium tracking-[0.06em] text-ivory/65">
          <MapPin className="w-3 h-3 text-gold/80 shrink-0" aria-hidden="true" />
          <span>Near Birla Dharmshala · Bodh Gaya, Bihar</span>
        </p>
      </header>

      {/* Main Center Launch Showcase */}
      <main className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center px-6 sm:px-8 py-10 sm:py-8 lg:py-2 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[760px] mx-auto flex flex-col items-center"
        >
          {/* Serene Hairline New Year Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-5 lg:mb-2.5">
            <span aria-hidden="true" className="w-7 sm:w-10 h-px bg-gradient-to-r from-transparent to-gold/75" />
            <span className="font-heading text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.22em] text-gold">
              New Year 2027
            </span>
            <span aria-hidden="true" className="w-7 sm:w-10 h-px bg-gradient-to-l from-transparent to-gold/75" />
          </div>

          {/* Fluid Display Headline */}
          <h1 className="font-display text-[clamp(26px,4.8vw,46px)] font-bold uppercase tracking-[0.04em] leading-[1.16] lg:leading-[1.1] text-ivory drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] max-w-[14ch] sm:max-w-none">
            A New Sacred Portal
            <span className="block text-gold mt-1.5 lg:mt-1">
              Arrives at Bodh Gaya
            </span>
          </h1>

          {/* Thin Gold Ornamental Divider */}
          <div
            aria-hidden="true"
            className="w-20 sm:w-32 h-[1.5px] bg-gradient-to-r from-transparent via-gold/80 to-transparent my-6 lg:my-3.5"
          />

          {/* Balanced Editorial Launch Message */}
          <p className="font-script italic text-[clamp(17px,1.85vw,20px)] leading-[1.6] lg:leading-[1.45] text-ivory/88 max-w-[32ch] sm:max-w-[60ch]">
            With the dawn of the New Year, our all-new Bodh Gaya travel portal launches — uniting curated Buddhist Circuit tours, private AC cars, Gaya Airport pickups, and local guidance in one seamless experience.
          </p>

          {/* Live New Year 2027 Countdown */}
          <div
            role="timer"
            aria-live="off"
            aria-label="Countdown to 2027 portal launch"
            className="mt-9 lg:mt-5 w-full max-w-[460px] grid grid-cols-4 gap-2.5 sm:gap-3"
          >
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="rounded-[14px] sm:rounded-[16px] bg-primary-deep/75 backdrop-blur-md border border-gold/42 shadow-[0_12px_28px_rgba(2,20,23,0.45)] px-1.5 py-3.5 sm:px-3 sm:py-3.5 lg:py-3 flex flex-col items-center"
              >
                <span className="font-display text-[clamp(22px,3vw,34px)] font-bold leading-none text-gold-light tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-1.5 font-heading text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.14em] text-ivory/72">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Direct Action CTAs */}
          <div className="mt-8 lg:mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-[340px] sm:max-w-none">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 lg:py-2.5 rounded-full bg-gold hover:bg-gold-light text-primary-deep font-heading text-[11px] font-extrabold uppercase tracking-[0.06em] shadow-[0_10px_24px_rgba(235,195,75,0.3)] transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 lg:w-3.5 lg:h-3.5 shrink-0" aria-hidden="true" />
              <span>Book on WhatsApp</span>
            </a>

            <a
              href={TOP_BAR_INFO.hotlineHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 lg:py-2.5 rounded-full bg-primary-deep/75 hover:bg-gold hover:text-primary-deep text-gold-light border-[1.5px] border-gold/70 font-heading text-[11px] font-bold uppercase tracking-[0.06em] transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 lg:w-3.5 lg:h-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{TOP_BAR_INFO.hotlineNumber}</span>
            </a>
          </div>

          {/* 3 Refined Service Pillars */}
          <div className="mt-9 lg:mt-6 w-full max-w-[340px] sm:max-w-[690px] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[14px] bg-primary-dark/65 backdrop-blur-sm border border-gold/25 px-4 py-3 lg:px-3 lg:py-2 flex items-center gap-3 lg:gap-2.5 text-left"
                >
                  <span className="w-9 h-9 lg:w-8 lg:h-8 rounded-full bg-gold/14 border border-gold/45 inline-flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-gold" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-[10.5px] lg:text-[10px] font-extrabold uppercase tracking-[0.05em] text-ivory leading-tight truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] lg:text-[10px] text-gold-light/75 leading-tight mt-0.5 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 shrink-0 w-full px-6 sm:px-8 pb-8 lg:pb-5 pt-2 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-[10.5px] text-ivory/68">
          <span>© 2027 Namasté Tour &amp; Travels · Bodh Gaya, Bihar</span>
          <span className="hidden sm:inline text-gold/50">•</span>
          <a
            href={`mailto:${TOP_BAR_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-gold-light/85 hover:text-gold transition-colors"
          >
            <Mail className="w-3.5 h-3.5 lg:w-3 lg:h-3 text-gold shrink-0" aria-hidden="true" />
            <span>{TOP_BAR_INFO.email}</span>
          </a>
        </div>
      </footer>
    </div>
  );
};
