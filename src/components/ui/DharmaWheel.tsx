import React from 'react';

interface DharmaWheelProps {
  className?: string;
  color?: string;
  spin?: boolean;
  strokeWidth?: number;
}

/**
 * Intricate golden Dharmachakra (Wheel of Dharma) matching the reference artwork:
 * double outer rim studded with 24 jewels, 8 lotus-bud spokes, and central 8-petal lotus hub.
 */
export const DharmaWheel: React.FC<DharmaWheelProps> = ({
  className = 'w-12 h-12',
  color = '#EBC34B',
  spin = false,
  strokeWidth = 2.6,
}) => {
  const spokes = Array.from({ length: 8 }, (_, i) => i * 45);
  const jewels = Array.from({ length: 24 }, (_, i) => i * 15 + 7.5);

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${spin ? 'dharma-spin-slow' : ''} ${className}`}
    >
      {/* Double Outer Rim */}
      <circle cx="120" cy="120" r="108" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="120" cy="120" r="95" stroke={color} strokeWidth={strokeWidth * 0.9} />

      {/* 24 Rim Stud Jewels */}
      {jewels.map((deg) => (
        <circle
          key={deg}
          cx="120"
          cy="18.5"
          r="2.8"
          stroke={color}
          strokeWidth={strokeWidth * 0.72}
          transform={`rotate(${deg} 120 120)`}
        />
      ))}

      {/* 8 Lotus-Bud Spokes Representing the Noble Eightfold Path */}
      {spokes.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <line
            x1="120"
            y1="82"
            x2="120"
            y2="58"
            stroke={color}
            strokeWidth={strokeWidth * 0.85}
          />
          <path
            d="M120 58C113 48 113 38 120 30C127 38 127 48 120 58Z"
            stroke={color}
            strokeWidth={strokeWidth * 0.82}
            strokeLinejoin="round"
          />
          <circle
            cx="120"
            cy="27"
            r="2.6"
            stroke={color}
            strokeWidth={strokeWidth * 0.72}
          />
        </g>
      ))}

      {/* Central Hub Ring */}
      <circle cx="120" cy="120" r="38" stroke={color} strokeWidth={strokeWidth} />
      <circle cx="120" cy="120" r="11" stroke={color} strokeWidth={strokeWidth} />

      {/* 8 Inner Lotus Hub Petals */}
      {spokes.map((deg) => (
        <path
          key={`p-${deg}`}
          d="M120 107C116 100 116 92 120 86C124 92 124 100 120 107Z"
          stroke={color}
          strokeWidth={strokeWidth * 0.78}
          strokeLinejoin="round"
          transform={`rotate(${deg} 120 120)`}
        />
      ))}
    </svg>
  );
};
