import React from 'react';
import { motion } from 'framer-motion';
import { CarFront, Users, Briefcase, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { FLEET_VEHICLES, FleetVehicle } from '../../data/fleet';
import { SectionHeading } from '../ui/SectionHeading';
import { BUDDHIST_ARTWORK, LotusBlossomIcon } from '../ui/BuddhistIcons';
import { BookingPrefill } from '../../utils/whatsapp';

interface FleetSectionProps {
  onBookVehicle: (prefill: BookingPrefill) => void;
}

/**
 * Private Cars & Pilgrimage Fleet section allowing pilgrims to choose
 * a sedan, SUV, Tempo Traveller, or AC coach and send an instant WhatsApp enquiry.
 */
export const FleetSection: React.FC<FleetSectionProps> = ({ onBookVehicle }) => {
  const handleSelect = (item: FleetVehicle) => {
    onBookVehicle({
      category: 'Transport',
      subject: `${item.name} — ${item.models}`,
      vehicle: `${item.name} (${item.models})`,
      pickupCity: 'Gaya / Bodh Gaya',
      dropCity: 'Rajgir / Nalanda / Varanasi',
    });
  };

  return (
    <section
      id="fleet"
      aria-label="Private cars and pilgrimage fleet"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-[#F8F3E8] to-ivory py-12 sm:py-18"
    >
      {/* Single softly faded golden Bodhi leaf watermark */}
      <img
        src={BUDDHIST_ARTWORK.bodhiLeafGold}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="hidden lg:block pointer-events-none select-none absolute -right-10 top-6 w-[240px] h-auto opacity-[0.14] illus-fade rotate-[-18deg]"
      />

      <div className="site-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-10">
          <SectionHeading
            eyebrow="PRIVATE FLEET & AIRPORT TRANSFERS"
            title="COMFORTABLE CARS FOR YOUR JOURNEY"
            className="mb-0"
          />
          <p className="text-[13.5px] text-muted max-w-[380px] leading-relaxed">
            Clean, air-conditioned private vehicles with experienced Bodh Gaya chauffeurs for local darshan, Rajgir–Nalanda loops, and multi-day circuits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {FLEET_VEHICLES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white rounded-[16px] sm:rounded-[18px] border border-line hover:border-gold shadow-card hover:shadow-card-hover p-4 sm:p-5 flex flex-col transition-all duration-200 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="w-12 h-12 rounded-[14px] bg-primary-dark text-gold inline-flex items-center justify-center shadow-sm border border-gold/40">
                  <CarFront className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
                </span>
                {item.accentTag ? (
                  <span className="px-2.5 py-1 rounded-full bg-gold text-primary-deep font-heading text-[10px] font-extrabold uppercase tracking-[0.06em]">
                    {item.accentTag}
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-sky-soft text-primary font-heading text-[10px] font-bold uppercase tracking-[0.06em] border border-line">
                    {item.category}
                  </span>
                )}
              </div>

              <h3 className="font-display text-[18px] font-bold uppercase text-ink leading-snug">
                {item.name}
              </h3>
              <p className="text-[12.5px] font-semibold text-gold-dark mb-3">
                {item.models}
              </p>

              <div className="grid grid-cols-2 gap-2 mb-3.5 text-[12px] text-ink/85">
                <span className="inline-flex items-center gap-1.5 bg-sky-soft/90 rounded-[8px] px-2.5 py-1.5 border border-line/60 font-medium">
                  <Users className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  {item.seats}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-sky-soft/90 rounded-[8px] px-2.5 py-1.5 border border-line/60 font-medium">
                  <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  {item.luggage}
                </span>
              </div>

              <p className="text-[12.5px] text-muted leading-relaxed mb-3">
                {item.idealFor}
              </p>

              <p className="inline-flex items-start gap-1.5 text-[11.5px] font-medium text-primary/90 mb-4">
                <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.routes}</span>
              </p>

              <ul className="space-y-1.5 mb-5 pt-3 border-t border-line/70 text-[12px] text-ink/80">
                {item.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent-green shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleSelect(item)}
                className="mt-auto w-full h-[42px] rounded-full bg-primary-dark hover:bg-primary text-gold-light border border-gold/45 font-heading text-[11px] font-extrabold uppercase tracking-[0.05em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Book / Enquire</span>
              </button>
            </motion.article>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-muted">
          <LotusBlossomIcon className="w-4 h-4 text-gold-dark shrink-0" />
          <span>
            Custom pickup from <strong className="text-ink">Gaya Airport (GAY)</strong>,{' '}
            <strong className="text-ink">Gaya Junction</strong>, or <strong className="text-ink">Patna</strong> — instant fare quotes on WhatsApp.
          </span>
        </div>
      </div>
    </section>
  );
};
