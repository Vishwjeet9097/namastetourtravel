import React, { useRef, useEffect, useState } from 'react';
import { Users, Plane, ThumbsUp, Headphones } from 'lucide-react';
import { STATS, StatItem } from '../../data/stats';
import { useCountUp } from '../../hooks/useCountUp';

const ICON_MAP = {
  users: Users,
  plane: Plane,
  thumbsUp: ThumbsUp,
  headset: Headphones,
};

interface StatCellProps {
  stat: StatItem;
  start: boolean;
  showDivider: boolean;
}

const StatCell: React.FC<StatCellProps> = ({ stat, start, showDivider }) => {
  const Icon = ICON_MAP[stat.icon];
  const animatedValue = useCountUp(stat.target, start && !stat.staticDisplay);

  const display = stat.staticDisplay
    ? stat.staticDisplay
    : `${animatedValue.toLocaleString('en-US')}${stat.suffix}`;

  return (
    <div
      className={`flex items-center justify-start gap-3 sm:gap-3.5 px-3 sm:px-6 lg:px-7 py-3 sm:py-3 ${
        showDivider ? 'lg:border-r lg:border-line' : ''
      }`}
    >
      <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-dark/8 border border-gold/40 flex items-center justify-center text-gold-dark">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.85} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="font-display text-[20px] sm:text-[24px] font-bold text-primary-dark leading-none tabular-nums mb-1">
          {display}
        </p>
        <p className="font-heading text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.04em] sm:tracking-[0.05em] text-muted leading-[1.35]">
          {stat.lines[0]}
          <br />
          {stat.lines[1]}
        </p>
      </div>
    </div>
  );
};

export const StatsBar: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      aria-label="Sacred heritage highlights"
      className="relative z-20 mt-2 mb-10 sm:mb-14"
    >
      <div className="site-container" ref={ref}>
        <div className="bg-white rounded-[18px] sm:rounded-[20px] shadow-stat border border-gold/45 px-2 sm:px-4 py-3 sm:py-6 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-y-1 sm:gap-y-2 lg:gap-y-0">
          {STATS.map((stat, idx) => (
            <StatCell
              key={stat.id}
              stat={stat}
              start={inView}
              showDivider={idx < STATS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
