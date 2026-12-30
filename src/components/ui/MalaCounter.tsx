import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { PrayerMalaIcon } from './BuddhistIcons';

interface MalaCounterProps {
  onBeadClick?: () => void;
  mantraLabel: string;
}

const TOTAL_BEADS = 108;
const VISUAL_BEADS = 27; // 27 beads visually representing 4 x 27 = 108 traditional count

/**
 * Interactive 108-bead digital chanting mala counter styled in sacred teal & burnished gold.
 * Tapping advances one bead with a calm golden glow and optional singing-bowl chime.
 */
export const MalaCounter: React.FC<MalaCounterProps> = ({
  onBeadClick,
  mantraLabel,
}) => {
  const [count, setCount] = useState(0);
  const completedRounds = Math.floor(count / TOTAL_BEADS);
  const currentInRound = count % TOTAL_BEADS;
  const activeVisual = currentInRound % VISUAL_BEADS;
  const reached108 = count > 0 && currentInRound === 0;

  const handleAdvance = () => {
    setCount((c) => c + 1);
    onBeadClick?.();
  };

  return (
    <div className="bg-primary-deep/60 border border-gold/35 rounded-[20px] p-5 sm:p-6 flex flex-col items-center text-center w-full lg:w-[270px] shrink-0 shadow-inner">
      <div className="inline-flex items-center gap-2 text-gold-light font-heading text-[10.5px] font-bold uppercase tracking-[0.12em] mb-3">
        <PrayerMalaIcon className="w-5 h-5 text-gold" />
        <span>108-Bead Mala Counter</span>
      </div>

      {/* Interactive Circular Mala Ring */}
      <button
        type="button"
        onClick={handleAdvance}
        aria-label={`Count next mantra bead. Current count ${count} of 108`}
        className="group relative w-[166px] h-[166px] flex items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-primary-deep active:scale-95 transition-transform cursor-pointer"
      >
        <svg viewBox="0 0 160 160" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle
            cx="80"
            cy="80"
            r="64"
            fill="none"
            stroke="rgba(235,195,75,0.22)"
            strokeWidth="1.2"
          />
          {Array.from({ length: VISUAL_BEADS }, (_, i) => {
            const angle = (i * Math.PI * 2) / VISUAL_BEADS - Math.PI / 2;
            const cx = 80 + Math.cos(angle) * 64;
            const cy = 80 + Math.sin(angle) * 64;
            const isLit = reached108 || i < activeVisual;
            const isCurrent = !reached108 && i === activeVisual && count > 0;
            const isGuru = i === 0;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={isGuru ? 5.6 : isCurrent ? 5.2 : 3.8}
                fill={isLit || isCurrent ? '#EBC34B' : 'rgba(251,247,239,0.28)'}
                stroke={isCurrent ? '#FFF4C2' : isGuru ? '#C99622' : 'none'}
                strokeWidth={isCurrent ? 2 : 1.2}
                className="transition-colors duration-200"
              />
            );
          })}
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          <motion.span
            key={count}
            initial={{ scale: 0.86, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="font-display text-[38px] font-bold text-gold leading-none tabular-nums"
          >
            {reached108 ? '108' : currentInRound}
          </motion.span>
          <span className="text-[10.5px] font-heading uppercase tracking-[0.08em] text-ivory/75 mt-1">
            of 108 beads
          </span>
          <span className="text-[10px] text-gold-light/85 mt-1 font-medium">
            Tap to chant
          </span>
        </div>
      </button>

      <p className="text-[12px] text-ivory/80 mt-3 leading-snug line-clamp-1">
        {mantraLabel}
      </p>

      {reached108 && (
        <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-light">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          One full mala completed!
        </p>
      )}

      <div className="mt-3 w-full flex items-center justify-between gap-2 pt-3 border-t border-gold/20 text-[11px]">
        <span className="text-ivory/70 font-medium tabular-nums">
          Rounds: <strong className="text-gold">{completedRounds}</strong>
        </span>
        <button
          type="button"
          onClick={() => setCount(0)}
          disabled={count === 0}
          className="inline-flex items-center gap-1 text-ivory/75 hover:text-gold-light disabled:opacity-40 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
