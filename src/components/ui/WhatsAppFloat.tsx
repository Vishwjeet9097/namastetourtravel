import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Floating WhatsApp concierge button anchored cleanly to the bottom-right corner
 * so pilgrims can enquire about cars, guides, or tours from any page.
 */
export const WhatsAppFloat: React.FC = () => {
  const url = buildWhatsAppUrl(
    'Namasté! I would like to enquire about a car booking / Buddhist pilgrimage tour in Bodh Gaya.',
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 group inline-flex items-center justify-center gap-2.5 p-3 sm:pl-3.5 sm:pr-4 sm:py-3 rounded-full bg-[#1F8A5B] hover:bg-[#18704A] text-white border-2 border-gold/75 shadow-[0_12px_30px_rgba(4,40,44,0.38)] transition-all duration-200 hover:-translate-y-0.5"
    >
      <span className="w-6 h-6 inline-flex items-center justify-center shrink-0">
        <MessageCircle className="w-5 h-5 fill-white/15" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="hidden sm:inline font-heading text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
