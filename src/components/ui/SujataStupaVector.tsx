import React from 'react';

interface SujataStupaVectorProps {
  className?: string;
  color?: string;
  accentColor?: string;
}

/**
 * Architectural vector illustration of the historic Sujata Garh Stupa
 * (Bakraur, across the Niranjana River from Bodh Gaya), faithfully modeled
 * after the real stepped brick mound, weathered terrace courses, and sacred
 * tree rising behind its crest. 100% transparent background.
 */
export const SujataStupaVector: React.FC<SujataStupaVectorProps> = ({
  className = 'w-full h-auto',
  color = '#EBC34B',
  accentColor,
}) => {
  const line = color;
  const soft = accentColor ?? color;

  return (
    <svg
      viewBox="0 0 640 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Vector illustration of Sujata Garh Stupa, Bodh Gaya"
    >
      {/* Spreading sacred tree rising behind the center crest of Sujata Stupa */}
      <g opacity="0.9">
        {/* Main tree trunk silhouettes peeking just behind crest */}
        <path
          d="M304 92 L308 72 M318 90 L321 68 M334 92 L330 74"
          stroke={soft}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Layered organic foliage canopy silhouette matching the real photo */}
        <path
          d="M236 96
             C230 82 238 66 254 64
             C252 50 264 38 280 40
             C286 24 306 16 322 22
             C338 14 358 22 366 36
             C382 34 398 46 398 62
             C412 66 416 84 404 96"
          stroke={soft}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={soft}
          fillOpacity="0.16"
        />
        {/* Inner botanical leaf texture strokes */}
        <path
          d="M262 66 C268 58 280 56 288 64 M296 48 C306 38 320 38 330 48 M342 54 C354 46 366 50 374 60 M280 78 C294 68 312 68 324 78 M338 76 C352 68 370 70 382 80 M308 32 C316 26 328 26 336 32"
          stroke={soft}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>

      {/* Main weathered brick mound silhouette (exact stepped Sujata Garh contour) */}
      <path
        d="M58 192
           L82 190
           L98 184
           L118 182
           L134 170
           L148 164
           L164 142
           L180 128
           L202 110
           L226 100
           L264 95
           L300 88
           L338 89
           L372 95
           L406 99
           L432 106
           L448 100
           L466 104
           L482 118
           L496 144
           L514 162
           L534 169
           L556 179
           L576 184
           L594 192
           Z"
        fill={line}
        fillOpacity="0.13"
        stroke={line}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Distinct upper stepped brick crown ridge */}
      <path
        d="M196 113 L442 113 M174 128 L484 128 M158 144 L496 144 M140 160 L516 160 M122 174 L548 174"
        stroke={line}
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Fine horizontal brick course hatching lines inside the dome */}
      <path
        d="M222 103 H418 M208 108 H438
           M186 119 H474 M180 124 H480
           M168 134 H488 M164 139 H492
           M152 149 H502 M146 155 H508
           M134 166 H528 M126 170 H540"
        stroke={line}
        strokeWidth="0.9"
        strokeDasharray="12 5 6 4 16 5"
        opacity="0.48"
      />

      {/* Subtle brick-step breaks mimicking real excavated terracotta masonry */}
      <path
        d="M210 113 V128 M274 113 V128 M348 113 V128 M408 113 V128
           M188 128 V144 M246 128 V144 M318 128 V144 M384 128 V144 M454 128 V144
           M218 144 V160 M292 144 V160 M362 144 V160 M430 144 V160
           M164 160 V174 M254 160 V174 M336 160 V174 M412 160 V174 M488 160 V174"
        stroke={line}
        strokeWidth="1.1"
        opacity="0.42"
      />

      {/* Lower stepped brick pradakshina (circumambulation) terrace */}
      <path
        d="M52 194 H598
           M40 202 H608
           M24 210 H620"
        stroke={line}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M44 198 H604 M32 206 H614"
        stroke={line}
        strokeWidth="1"
        strokeDasharray="10 6"
        opacity="0.55"
      />

      {/* Delicate ground horizon flourish */}
      <path
        d="M12 218 H628"
        stroke={line}
        strokeWidth="1.1"
        opacity="0.35"
      />

      {/* Subtle left & right flanking Bodhi/palm horizon accents */}
      <g opacity="0.48">
        <path d="M98 184 V154 M92 158 C94 150 102 150 104 158 M88 164 C92 158 98 158 98 164" stroke={soft} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M558 179 V152 M552 156 C554 148 562 148 564 156 M558 160 C562 154 568 154 570 160" stroke={soft} strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
};
