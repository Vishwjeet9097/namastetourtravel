import React from 'react';
import { MapPin, Phone, Mail, Globe, MessageCircle } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa6';
import { FOOTER_COLUMNS } from '../../data/footerLinks';
import { TOP_BAR_INFO } from '../../data/navLinks';
import { PageId } from '../../data/pages';
import { Logo } from '../ui/Logo';
import { BhikkhuMeditatingIcon, LotusBlossomIcon } from '../ui/BuddhistIcons';
import { SujataStupaVector } from '../ui/SujataStupaVector';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const SOCIALS = [
  { label: 'Facebook', icon: FaFacebookF },
  { label: 'Instagram', icon: FaInstagram },
  { label: 'YouTube', icon: FaYoutube },
  { label: 'TikTok', icon: FaTiktok },
];

/**
 * Rich deep sacred teal 5-column footer featuring the crisp white & gold
 * transparent Namasté Tour & Travels logo and golden Buddhist motifs.
 */
export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden bg-primary-deep border-t-2 border-gold/45 pt-10 sm:pt-12 pb-20 sm:pb-8 text-ivory"
    >
      {/* Single softly faded Sujata Garh Stupa horizon vector */}
      <SujataStupaVector
        className="hidden md:block pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[680px] opacity-[0.09] illus-fade-bottom"
        color="#EBC34B"
      />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.95fr_0.9fr_1.25fr] gap-8 lg:gap-6 pb-8">
          {/* Column 1: Transparent Namasté Logo + Mantra + Social */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-block cursor-pointer"
              aria-label="Go to home page"
            >
              <Logo className="h-12 w-auto" />
            </button>
            <p className="font-tibetan text-gold text-[18px] leading-none">
              ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ
            </p>
            <p className="text-[13px] leading-[1.6] text-ivory/80 max-w-[270px]">
              Guiding mindful journeys across Bodh Gaya, Rajgir, Nalanda, and Vaishali.
            </p>
            <div className="flex items-center gap-2.5 pt-1" aria-label="Social channels">
              {SOCIALS.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label={label}
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-gold bg-primary border border-gold/30 hover:bg-gold hover:text-primary-deep transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Columns 2–4: Link Lists */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-[12px] font-extrabold uppercase tracking-[0.07em] text-gold mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      className="text-[13px] text-ivory/80 hover:text-gold-light transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 5: Contact */}
          <div>
            <h3 className="font-heading text-[12px] font-extrabold uppercase tracking-[0.07em] text-gold mb-4">
              LOCATION &amp; DESK
            </h3>
            <ul className="space-y-2.5 text-[13px] text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{TOP_BAR_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={TOP_BAR_INFO.hotlineHref}
                  className="hover:text-gold-light transition-colors tabular-nums font-medium"
                >
                  {TOP_BAR_INFO.hotlineNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#4FD194] shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl('Namasté! I would like to book a car or pilgrimage tour.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light transition-colors tabular-nums font-medium"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${TOP_BAR_INFO.email}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {TOP_BAR_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onNavigate('guide')}
                  className="hover:text-gold-light transition-colors cursor-pointer"
                >
                  {TOP_BAR_INFO.website}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left text-[12px] text-ivory/65">
          <p className="inline-flex items-center justify-center sm:justify-start gap-2">
            <BhikkhuMeditatingIcon className="w-5 h-5 text-gold shrink-0" />
            <span>© 2026 Namasté Tour &amp; Travels · Bodh Gaya Sacred Circuit.</span>
          </p>
          <p className="inline-flex items-center justify-center sm:justify-end gap-2 font-script italic text-[15px] sm:text-[16px] text-gold-light/90">
            <LotusBlossomIcon className="w-5 h-5 text-gold shrink-0" />
            <span>Sabbe Satta Sukhi Hontu — May all beings be peaceful</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
