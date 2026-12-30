import React from 'react';
import { CalendarCheck2 } from 'lucide-react';
import { Tour } from '../../data/tours';
import { Badge } from './Badge';
import { Button } from './Button';
import { SafeImage } from './SafeImage';

interface TourCardProps {
  tour: Tour;
  onViewDetails: (tour: Tour) => void;
}

/**
 * Individual tour card matching the reference screenshot:
 * rounded top image with top-left badge, uppercase title, duration,
 * bold VND price, green calendar-check departure row, and compact blue button.
 */
export const TourCard: React.FC<TourCardProps> = ({ tour, onViewDetails }) => {
  return (
    <article className="group bg-white rounded-[16px] shadow-card border border-line/90 hover:border-gold flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1.5 hover:shadow-card-hover">
      {/* Top Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-tint">
        <SafeImage
          src={tour.image}
          alt={tour.alt}
          width={640}
          height={480}
          loading="lazy"
          fallbackTitle={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <Badge
          variant={tour.category}
          className="absolute top-3 left-3"
        >
          {tour.badgeLabel}
        </Badge>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <h3 className="font-heading text-[14.5px] font-extrabold uppercase tracking-[-0.01em] text-ink leading-[1.3] mb-1.5 line-clamp-2 min-h-[2.6em]">
          {tour.title}
        </h3>

        <p className="text-[13px] text-muted mb-3">
          {tour.duration}
        </p>

        <p className="font-heading text-[16.5px] font-extrabold text-ink tabular-nums mb-2">
          {tour.price}
        </p>

        <div className="flex items-center gap-1.5 text-[12px] text-muted mb-4">
          <CalendarCheck2
            className="w-4 h-4 text-accent-green shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="truncate text-ink/85 font-medium">
            {tour.departure}
          </span>
        </div>

        <div className="mt-auto">
          <Button
            variant="compact"
            pill={false}
            onClick={() => onViewDetails(tour)}
            className="rounded-[10px] hover:shadow-md"
          >
            VIEW DETAILS
          </Button>
        </div>
      </div>
    </article>
  );
};
