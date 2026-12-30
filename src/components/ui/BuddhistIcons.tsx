import React from 'react';

export const BUDDHIST_ARTWORK = {
  // True alpha-transparent line illustrations (gold for dark teal, teal for warm ivory)
  monksBodhiGold: '/assets/illus-bodhi-monks-gold.png',
  monksBodhiTeal: '/assets/illus-bodhi-monks-teal.png',
  mahabodhiGold: '/assets/illus-mahabodhi-gold.png',
  mahabodhiTeal: '/assets/illus-mahabodhi-teal.png',
  lotusGold: '/assets/illus-lotus-gold.png',
  lotusTeal: '/assets/illus-lotus-teal.png',
  bodhiLeafGold: '/assets/illus-bodhi-leaf-gold.png',
  bodhiLeafBronze: '/assets/illus-bodhi-leaf-bronze.png',
  bodhiLeafOriginal: '/assets/illus-bodhi-leaf.png',
};

interface IconProps {
  className?: string;
  color?: string;
}

/**
 * Minimalist serene meditating Bhikkhu silhouette seated in lotus posture
 * with a subtle enlightenment halo ring.
 */
export const BhikkhuMeditatingIcon: React.FC<IconProps> = ({
  className = 'w-10 h-10',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="21" r="11" stroke={color} strokeWidth="1.6" strokeDasharray="2 3" opacity="0.7" />
    <circle cx="32" cy="20" r="5" fill={color} />
    <circle cx="32" cy="13.5" r="2.1" fill={color} />
    <path
      d="M20 40C20 31.5 25 27 32 27C39 27 44 31.5 44 40L41 44H23L20 40Z"
      fill={color}
    />
    <path
      d="M14 48C14 44.5 18 42.5 25 42.5H39C46 42.5 50 44.5 50 48C50 50.5 47 52 42 52H22C17 52 14 50.5 14 48Z"
      fill={color}
    />
    <path
      d="M27 29.5L36 39M28 45.5H36"
      stroke="rgba(251,247,239,0.55)"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M12 55.5C18 57.5 25 58 32 58C39 58 46 57.5 52 55.5"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Tibetan brass singing bowl resting on a cushion with striker & sound arcs.
 */
export const SingingBowlIcon: React.FC<IconProps> = ({
  className = 'w-10 h-10',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M22 19C26 14 38 14 42 19" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
    <path d="M16 14C23 7 41 7 48 14" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.4" />
    <path d="M40 28L53 16" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="53.5" cy="15.5" r="2.6" fill={color} />
    <ellipse cx="30" cy="30" rx="20" ry="5" stroke={color} strokeWidth="2.4" />
    <path
      d="M10 30C10 43.5 18 50 30 50C42 50 50 43.5 50 30"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path d="M14 38C18.5 40.5 24 41.5 30 41.5C36 41.5 41.5 40.5 46 38" stroke={color} strokeWidth="1.4" opacity="0.65" />
    <rect x="20" y="51" width="20" height="4.5" rx="2.25" fill={color} opacity="0.85" />
  </svg>
);

/**
 * Circular prayer mala (rosary) with guru bead and flowing tassel.
 */
export const PrayerMalaIcon: React.FC<IconProps> = ({
  className = 'w-10 h-10',
  color = 'currentColor',
}) => {
  const beads = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * Math.PI * 2) / 16 - Math.PI / 2;
    return {
      cx: 32 + Math.cos(angle) * 19,
      cy: 27 + Math.sin(angle) * 19,
      isGuru: i === 4,
    };
  });

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="27" r="19" stroke={color} strokeWidth="1" opacity="0.4" />
      {beads.map((b, idx) => (
        <circle
          key={idx}
          cx={b.cx}
          cy={b.cy}
          r={b.isGuru ? 3.8 : 2.6}
          fill={color}
        />
      ))}
      <path d="M32 49.5V56.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M29 53L26.5 59.5M35 53L37.5 59.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

/**
 * Symmetrical sacred eight-petal lotus blossom emblem.
 */
export const LotusBlossomIcon: React.FC<IconProps> = ({
  className = 'w-10 h-10',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 14C26 24 26 36 32 44C38 36 38 24 32 14Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M32 44C23 39 18 29 20 20C25 24 28 31 32 44Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 44C41 39 46 29 44 20C39 24 36 31 32 44Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 44C21 44 12 38 9 29C15 29 22 33 32 44Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 44C43 44 52 38 55 29C49 29 42 33 32 44Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M14 48C20 51.5 26 52.5 32 52.5C38 52.5 44 51.5 50 48"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Miniature sacred stupa silhouette echoing Bodh Gaya & Rajgir peace pagodas.
 */
export const SacredStupaIcon: React.FC<IconProps> = ({
  className = 'w-10 h-10',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M32 8L36 22H28L32 8Z" fill={color} />
    <rect x="27" y="23" width="10" height="4" rx="1" fill={color} />
    <path d="M18 42C18 33 24 28 32 28C40 28 46 33 46 42H18Z" stroke={color} strokeWidth="2.4" />
    <rect x="13" y="42" width="38" height="5" rx="1.5" fill={color} />
    <rect x="9" y="49" width="46" height="5" rx="1.5" fill={color} opacity="0.85" />
    <path d="M32 33C29.5 33 28 35 28 38V42H36V38C36 35 34.5 33 32 33Z" fill={color} />
  </svg>
);
