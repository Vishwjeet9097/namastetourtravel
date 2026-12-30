import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa6';
import { TOP_BAR_INFO } from '../../data/navLinks';

const SOCIAL_LINKS = [
  { name: 'Facebook', href: '#contact', icon: FaFacebookF },
  { name: 'Instagram', href: '#contact', icon: FaInstagram },
  { name: 'YouTube', href: '#contact', icon: FaYoutube },
  { name: 'TikTok', href: '#contact', icon: FaTiktok },
];

/**
 * Deep sacred teal utility bar with gold icons and ivory text.
 */
export const TopBar: React.FC = () => {
  return (
    <div className="bg-primary-deep border-b border-gold/20 text-[12px] text-ivory/90">
      <div className="site-container min-h-10 py-1.5 flex items-center justify-between gap-2 sm:gap-4">
        <div className="hidden lg:flex items-center gap-1.5 whitespace-nowrap shrink-0">
          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
          <span className="font-medium">{TOP_BAR_INFO.address}</span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap shrink-0 text-ivory/85">
          <Clock className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>{TOP_BAR_INFO.hours}</span>
          <span aria-hidden="true" className="mx-1.5 text-gold/50">·</span>
          <span className="font-tibetan text-gold-light text-[13px]">ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ</span>
        </div>

        <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-2.5 sm:gap-5">
          <a
            href={TOP_BAR_INFO.hotlineHref}
            className="inline-flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap shrink-0 text-[11.5px] sm:text-[12px]"
          >
            <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>
              <span className="hidden min-[400px]:inline">{TOP_BAR_INFO.hotlineLabel}{' '}</span>
              <strong className="font-heading font-bold text-gold-light tabular-nums">
                {TOP_BAR_INFO.hotlineNumber}
              </strong>
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0" aria-label="Social media links">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                className="w-6 h-6 rounded-full inline-flex items-center justify-center text-ivory/85 hover:bg-gold hover:text-primary-deep transition-colors"
              >
                <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
