import React from 'react';
import {
  Plane,
  Building2,
  BookUser,
  Bus,
  Ticket,
  Umbrella,
} from 'lucide-react';
import { ServiceItem } from '../../data/services';

const SERVICE_ICONS = {
  plane: Plane,
  building: Building2,
  passport: BookUser,
  bus: Bus,
  ticket: Ticket,
  beach: Umbrella,
};

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
}

/**
 * Compact square-ish white service card with royal-blue line icon above
 * a 2-line uppercase caption, matching the King Travel reference row.
 */
export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onSelect,
}) => {
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      className="group w-full h-full min-h-[128px] bg-white/95 hover:bg-primary-dark rounded-[14px] px-3 py-4 flex flex-col items-center justify-center text-center shadow-[0_8px_22px_rgba(6,59,64,0.09)] border border-gold/30 hover:border-gold transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <Icon
        className="w-9 h-9 text-primary group-hover:text-gold mb-3 transition-all duration-200 group-hover:scale-110"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="font-heading text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.02em] text-ink group-hover:text-ivory leading-[1.32] transition-colors">
        {service.titleLines[0]}
        <br />
        {service.titleLines[1]}
      </span>
    </button>
  );
};
