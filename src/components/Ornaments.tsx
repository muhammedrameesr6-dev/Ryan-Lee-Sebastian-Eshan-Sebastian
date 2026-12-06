import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Lush Watercolor Sage-Green Foliage, White Blossoms & Golden Light Canopy
 * Matches the organic, colorful top botanical canopy of the Pinterest reference on Pure White.
 */
export const TopFoliageCanopy: React.FC<OrnamentProps> = ({ className = 'w-full h-40 sm:h-48' }) => (
  <svg
    viewBox="0 0 1200 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMin slice"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="sageMistL" cx="18%" cy="0%" r="42%">
        <stop offset="0%" stopColor="#9DB298" stopOpacity="0.24" />
        <stop offset="60%" stopColor="#D8C49D" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sageMistR" cx="82%" cy="0%" r="42%">
        <stop offset="0%" stopColor="#9DB298" stopOpacity="0.24" />
        <stop offset="60%" stopColor="#D8C49D" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sageMistC" cx="50%" cy="0%" r="38%">
        <stop offset="0%" stopColor="#B8C7B3" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="leafSage" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9BB096" />
        <stop offset="100%" stopColor="#6D8569" />
      </linearGradient>
      <linearGradient id="leafLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#CBD8C6" />
        <stop offset="100%" stopColor="#8CA387" />
      </linearGradient>
    </defs>

    {/* Soft watercolor sage & gold mist */}
    <rect width="1200" height="190" fill="url(#sageMistL)" />
    <rect width="1200" height="190" fill="url(#sageMistR)" />
    <rect width="1200" height="190" fill="url(#sageMistC)" />

    {/* Left Draping Branches */}
    <path d="M-20 10C100 35 200 75 295 132" stroke="#7A9075" strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
    <path d="M40 -5C140 30 220 50 345 68" stroke="#9BB096" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
    <path d="M110 0C140 45 155 85 162 128" stroke="#7A9075" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />

    {/* Left Sage & Olive Watercolor Leaves */}
    <ellipse cx="45" cy="36" rx="15" ry="23" transform="rotate(-35 45 36)" fill="url(#leafSage)" opacity="0.88" />
    <ellipse cx="95" cy="54" rx="13" ry="21" transform="rotate(-20 95 54)" fill="url(#leafLight)" opacity="0.92" />
    <ellipse cx="145" cy="72" rx="12" ry="19" transform="rotate(-15 145 72)" fill="url(#leafSage)" opacity="0.85" />
    <ellipse cx="195" cy="92" rx="11" ry="17" transform="rotate(10 195 92)" fill="url(#leafLight)" opacity="0.9" />
    <ellipse cx="245" cy="112" rx="10" ry="16" transform="rotate(25 245 112)" fill="url(#leafSage)" opacity="0.82" />
    <ellipse cx="220" cy="40" rx="11" ry="17" transform="rotate(50 220 40)" fill="url(#leafLight)" opacity="0.85" />
    <ellipse cx="285" cy="52" rx="10" ry="15" transform="rotate(60 285 52)" fill="url(#leafSage)" opacity="0.78" />
    <ellipse cx="155" cy="112" rx="9" ry="14" transform="rotate(18 155 112)" fill="url(#leafLight)" opacity="0.85" />

    {/* Right Draping Branches */}
    <path d="M1220 10C1100 35 1000 75 905 132" stroke="#7A9075" strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
    <path d="M1160 -5C1060 30 980 50 855 68" stroke="#9BB096" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
    <path d="M1090 0C1060 45 1045 85 1038 128" stroke="#7A9075" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />

    {/* Right Sage & Olive Watercolor Leaves */}
    <ellipse cx="1155" cy="36" rx="15" ry="23" transform="rotate(35 1155 36)" fill="url(#leafSage)" opacity="0.88" />
    <ellipse cx="1105" cy="54" rx="13" ry="21" transform="rotate(20 1105 54)" fill="url(#leafLight)" opacity="0.92" />
    <ellipse cx="1055" cy="72" rx="12" ry="19" transform="rotate(15 1055 72)" fill="url(#leafSage)" opacity="0.85" />
    <ellipse cx="1005" cy="92" rx="11" ry="17" transform="rotate(-10 1005 92)" fill="url(#leafLight)" opacity="0.9" />
    <ellipse cx="955" cy="112" rx="10" ry="16" transform="rotate(-25 955 112)" fill="url(#leafSage)" opacity="0.82" />
    <ellipse cx="980" cy="40" rx="11" ry="17" transform="rotate(-50 980 40)" fill="url(#leafLight)" opacity="0.85" />
    <ellipse cx="915" cy="52" rx="10" ry="15" transform="rotate(-60 915 52)" fill="url(#leafSage)" opacity="0.78" />
    <ellipse cx="1045" cy="112" rx="9" ry="14" transform="rotate(-18 1045 112)" fill="url(#leafLight)" opacity="0.85" />

    {/* Center Delicate Hanging Tendrils */}
    <path d="M430 0C475 30 528 44 600 46C672 44 725 30 770 0" stroke="#9BB096" strokeWidth="1" opacity="0.7" />
    <ellipse cx="505" cy="24" rx="8" ry="12" transform="rotate(55 505 24)" fill="url(#leafLight)" opacity="0.85" />
    <ellipse cx="695" cy="24" rx="8" ry="12" transform="rotate(-55 695 24)" fill="url(#leafLight)" opacity="0.85" />
    <ellipse cx="600" cy="36" rx="7" ry="10" transform="rotate(90 600 36)" fill="url(#leafSage)" opacity="0.75" />

    {/* White Baby's Breath Blossoms */}
    {[
      [120, 42, 5], [165, 92, 4.2], [210, 65, 4.5], [270, 88, 3.6], [315, 44, 3.5],
      [1080, 42, 5], [1035, 92, 4.2], [990, 65, 4.5], [930, 88, 3.6], [885, 44, 3.5],
      [480, 38, 3.6], [550, 52, 4], [650, 52, 4], [720, 38, 3.6],
    ].map(([cx, cy, r], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#C5A46D" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={Number(r) * 0.35} fill="#E7C983" />
      </g>
    ))}

    {/* Warm Golden Bokeh & Light Speckles */}
    {[
      [85, 96, 2.4], [180, 128, 2.1], [295, 118, 2.5], [380, 74, 1.8], [430, 92, 1.6],
      [1115, 96, 2.4], [1020, 128, 2.1], [905, 118, 2.5], [820, 74, 1.8], [770, 92, 1.6],
      [580, 70, 1.8], [620, 70, 1.8],
    ].map(([cx, cy, r], i) => (
      <circle key={`g-${i}`} cx={cx} cy={cy} r={r} fill="#D8B36A" opacity="0.7" />
    ))}
  </svg>
);

/**
 * Colorful Watercolor Holy Bible, Rosary, Lit Altar Candle & Golden Chalice with Host & Cross
 */
export const BibleCandleChaliceCluster: React.FC<OrnamentProps> = ({ className = 'w-64 h-44' }) => (
  <svg
    viewBox="0 0 260 175"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="goldRich" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EAD6AA" />
        <stop offset="50%" stopColor="#C5A46D" />
        <stop offset="100%" stopColor="#9C7A44" />
      </linearGradient>
      <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE699" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="flameFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF7D6" />
        <stop offset="55%" stopColor="#F6C358" />
        <stop offset="100%" stopColor="#D98A2B" />
      </linearGradient>
    </defs>

    {/* Soft sage & gold radial mist */}
    <ellipse cx="130" cy="126" rx="118" ry="40" fill="#9DB298" opacity="0.16" />

    {/* Botanical sage eucalyptus sprigs behind */}
    <path d="M26 142C18 118 22 92 34 72" stroke="#7A9075" strokeWidth="1.2" strokeLinecap="round" />
    <ellipse cx="22" cy="108" rx="6.5" ry="9.5" transform="rotate(-30 22 108)" fill="#B6C7B2" stroke="#7A9075" strokeWidth="0.7" />
    <ellipse cx="30" cy="86" rx="6" ry="8.5" transform="rotate(-15 30 86)" fill="#8CA387" stroke="#6D8569" strokeWidth="0.7" />

    <path d="M234 142C242 118 238 92 226 72" stroke="#7A9075" strokeWidth="1.2" strokeLinecap="round" />
    <ellipse cx="238" cy="108" rx="6.5" ry="9.5" transform="rotate(30 238 108)" fill="#B6C7B2" stroke="#7A9075" strokeWidth="0.7" />
    <ellipse cx="230" cy="86" rx="6" ry="8.5" transform="rotate(15 230 86)" fill="#8CA387" stroke="#6D8569" strokeWidth="0.7" />

    {/* Holy Bible (Left-Center) with Ivory/Parchment Cover & Gold Cross */}
    <g transform="translate(26, 92)">
      <path d="M6 34L44 18L92 36L54 54L6 34Z" fill="#F4EDE0" stroke="#C5A46D" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6 34V44L54 64L92 45V36" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M10 39L54 58L90 40" stroke="#D8C49D" strokeWidth="1" />
      <path d="M40 30L56 37M51 28L45 39" stroke="url(#goldRich)" strokeWidth="1.7" strokeLinecap="round" />
    </g>

    {/* Rosary Beads draped over Bible */}
    <path
      d="M34 132C26 144 36 156 52 156C66 156 74 146 70 138"
      stroke="#5C4A38"
      strokeWidth="1.6"
      strokeDasharray="1 5.5"
      strokeLinecap="round"
    />
    <path d="M52 156V165M48.5 160.5H55.5" stroke="url(#goldRich)" strokeWidth="1.4" strokeLinecap="round" />

    {/* Lit Altar Candle (Center) with Warm Glowing Flame */}
    <g transform="translate(106, 44)">
      <circle cx="14" cy="11" r="15" fill="url(#flameGlow)" />
      <path d="M14 2C17.5 8.5 18.5 13 14 17.5C9.5 13 10.5 8.5 14 2Z" fill="url(#flameFill)" />
      <line x1="14" y1="17" x2="14" y2="21" stroke="#493A2A" strokeWidth="1.1" />
      <rect x="6" y="21" width="16" height="44" rx="2" fill="#FCF9F2" stroke="#C5A46D" strokeWidth="1.3" />
      <path d="M14 31V45M10 36H18" stroke="url(#goldRich)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M2 65H26L23 70H5L2 65Z" fill="url(#goldRich)" />
    </g>

    {/* Golden Chalice & Sacred Host with Cross (Right) */}
    <g transform="translate(152, 22)">
      <circle cx="38" cy="22" r="14" fill="#FFFDF7" stroke="#C5A46D" strokeWidth="1.4" />
      <path d="M38 14V30M31 22H45" stroke="url(#goldRich)" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M16 44H60C60 62 50 74 38 74C26 74 16 62 16 44Z"
        fill="url(#goldRich)"
      />
      <path d="M20 50H56" stroke="#FFF8E7" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
      <path d="M38 74V106" stroke="url(#goldRich)" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="38" cy="89" rx="6" ry="4" fill="#EAD6AA" stroke="#9C7A44" strokeWidth="1" />
      <path
        d="M20 116C24 109 30 106 38 106C46 106 52 109 56 116H20Z"
        fill="url(#goldRich)"
      />
    </g>
  </svg>
);

/**
 * Serene Praying Hands with Rosary Beads in Warm Ivory, Sage & Matte Gold
 */
export const PrayingHandsRosary: React.FC<OrnamentProps> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="42" cy="42" r="34" fill="#9DB298" opacity="0.14" />
    {/* Soft white & gold halo */}
    <circle cx="42" cy="36" r="24" stroke="#D8C49D" strokeWidth="1" strokeDasharray="2 3" />
    {/* Praying Hands */}
    <path
      d="M42 14C38 22 33 34 31 46C30 50 32 54 36 55L42 56L48 55C52 54 54 50 53 46C51 34 46 22 42 14Z"
      fill="#FCF9F2"
      stroke="#C5A46D"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M42 14V56" stroke="#C5A46D" strokeWidth="1.2" />
    {/* Rosary draped over hands */}
    <path
      d="M31 46C24 54 28 66 38 68"
      stroke="#5C4A38"
      strokeWidth="1.5"
      strokeDasharray="1 5"
      strokeLinecap="round"
    />
    <path d="M38 68V76M35 71.5H41" stroke="#C5A46D" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/**
 * Top Reference Motif: Gold-Outlined White Cross over Colorful Sage & Floral Cluster
 */
export const GoldOutlinedCrossCluster: React.FC<OrnamentProps> = ({ className = 'w-28 h-24' }) => (
  <svg
    viewBox="0 0 140 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="70" cy="54" r="38" fill="#9DB298" opacity="0.18" />
    <ellipse cx="34" cy="64" rx="9" ry="12" transform="rotate(-35 34 64)" fill="#B6C7B2" stroke="#7A9075" strokeWidth="0.8" />
    <ellipse cx="48" cy="48" rx="8" ry="10.5" transform="rotate(-15 48 48)" fill="#8CA387" stroke="#6D8569" strokeWidth="0.8" />
    <ellipse cx="106" cy="64" rx="9" ry="12" transform="rotate(35 106 64)" fill="#B6C7B2" stroke="#7A9075" strokeWidth="0.8" />
    <ellipse cx="92" cy="48" rx="8" ry="10.5" transform="rotate(15 92 48)" fill="#8CA387" stroke="#6D8569" strokeWidth="0.8" />
    <circle cx="52" cy="66" r="10" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <circle cx="52" cy="66" r="3.2" fill="#E7C983" />
    <circle cx="88" cy="66" r="10" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <circle cx="88" cy="66" r="3.2" fill="#E7C983" />
    <path
      d="M64 14H76V40H100V52H76V96H64V52H40V40H64V14Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M66.5 16.5H73.5V42.5H97.5V49.5H73.5V93.5H66.5V49.5H42.5V42.5H66.5V16.5Z"
      stroke="#D8C49D"
      strokeWidth="0.9"
    />
  </svg>
);

/**
 * Golden Chalice nestled in Sage Eucalyptus & Creamy White Roses
 */
export const GoldenChaliceOrnament: React.FC<OrnamentProps> = ({ className = 'w-24 h-28' }) => (
  <svg
    viewBox="0 0 120 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="76" r="36" fill="#9DB298" opacity="0.16" />
    <ellipse cx="28" cy="96" rx="8" ry="11" transform="rotate(-35 28 96)" fill="#B6C7B2" stroke="#7A9075" strokeWidth="0.8" />
    <ellipse cx="92" cy="96" rx="8" ry="11" transform="rotate(35 92 96)" fill="#8CA387" stroke="#6D8569" strokeWidth="0.8" />
    <circle cx="60" cy="24" r="11" fill="#FFFDF7" stroke="#C5A46D" strokeWidth="1.4" />
    <path d="M60 18V30M54.5 24H65.5" stroke="#C5A46D" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M40 42H80C80 58 72 68 60 68C48 68 40 58 40 42Z" fill="#C5A46D" stroke="#9C7A44" strokeWidth="1" />
    <path d="M43 48H77" stroke="#FFF8E7" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
    <path d="M60 68V98" stroke="#C5A46D" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="60" cy="81" rx="5.5" ry="4" fill="#EAD6AA" stroke="#9C7A44" strokeWidth="1" />
    <path d="M42 106C45 100 52 98 60 98C68 98 75 100 78 106H42Z" fill="#C5A46D" />
    <circle cx="38" cy="108" r="9" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
    <circle cx="38" cy="108" r="3" fill="#E7C983" />
    <circle cx="82" cy="108" r="9" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
    <circle cx="82" cy="108" r="3" fill="#E7C983" />
  </svg>
);

/**
 * Golden IHS Monstrance Sunburst with Cross & Sage/Rose Base
 */
export const IhsMonstranceOrnament: React.FC<OrnamentProps> = ({ className = 'w-24 h-28' }) => (
  <svg
    viewBox="0 0 120 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="58" r="38" fill="#D8C49D" opacity="0.18" />
    <path d="M60 10V24M54 16H66" stroke="#C5A46D" strokeWidth="1.8" strokeLinecap="round" />
    {Array.from({ length: 16 }).map((_, idx) => {
      const angle = (idx * 22.5 * Math.PI) / 180;
      const r1 = 20;
      const r2 = idx % 2 === 0 ? 34 : 28;
      return (
        <line
          key={idx}
          x1={60 + Math.cos(angle) * r1}
          y1={54 + Math.sin(angle) * r1}
          x2={60 + Math.cos(angle) * r2}
          y2={54 + Math.sin(angle) * r2}
          stroke={idx % 2 === 0 ? '#C5A46D' : '#E7C983'}
          strokeWidth={idx % 2 === 0 ? '1.5' : '1'}
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="60" cy="54" r="19" fill="#FFFDF7" stroke="#C5A46D" strokeWidth="1.6" />
    <circle cx="60" cy="54" r="14" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
    <text
      x="60"
      y="57.5"
      textAnchor="middle"
      fill="#9C7A44"
      fontSize="10"
      fontFamily="Cormorant Garamond, serif"
      fontWeight="700"
      letterSpacing="1"
    >
      IHS
    </text>
    <path d="M60 73V102" stroke="#C5A46D" strokeWidth="2.4" strokeLinecap="round" />
    <ellipse cx="60" cy="86" rx="5" ry="3.5" fill="#EAD6AA" stroke="#9C7A44" strokeWidth="1" />
    <path d="M44 108C47 103 53 101 60 101C67 101 73 103 76 108H44Z" fill="#C5A46D" />
    <ellipse cx="32" cy="102" rx="7" ry="9.5" transform="rotate(-30 32 102)" fill="#B6C7B2" stroke="#7A9075" strokeWidth="0.7" />
    <ellipse cx="88" cy="102" rx="7" ry="9.5" transform="rotate(30 88 102)" fill="#8CA387" stroke="#6D8569" strokeWidth="0.7" />
    <circle cx="42" cy="110" r="9" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
    <circle cx="78" cy="110" r="9" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
  </svg>
);

/** Graceful Descending Holy Spirit Dove with Olive Sprig */
export const HolySpiritDove: React.FC<OrnamentProps> = ({ className = 'w-16 h-14' }) => (
  <svg
    viewBox="0 0 80 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M40 6V13M26 11L30 16M54 11L50 16" stroke="#D8C49D" strokeWidth="1.2" strokeLinecap="round" />
    <path
      d="M40 24C34 15 18 14 10 22C18 24 25 28 31 35C22 36 15 41 12 48C22 47 32 45 38 41C42 46 47 51 54 54C52 46 49 41 46 37C55 34 63 26 68 18C57 18 47 20 40 24Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M68 18L76 22" stroke="#7A9075" strokeWidth="1.1" strokeLinecap="round" />
    <ellipse cx="73" cy="19" rx="2.8" ry="1.5" transform="rotate(-25 73 19)" fill="#8CA387" />
  </svg>
);

/** Colorful Sage Eucalyptus, White Lily & Gold-Center Rose Garland */
export const BotanicalGarland: React.FC<OrnamentProps & { flip?: 'x' | 'y' | 'xy' }> = ({
  className = 'w-32 h-32',
  flip,
}) => {
  const transform =
    flip === 'x'
      ? 'scale(-1, 1)'
      : flip === 'y'
        ? 'scale(1, -1)'
        : flip === 'xy'
          ? 'scale(-1, -1)'
          : undefined;

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      <path
        d="M14 164C18 110 44 58 104 26C128 14 150 10 168 12"
        stroke="#7A9075"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <ellipse cx="26" cy="108" rx="9" ry="12" transform="rotate(-35 26 108)" fill="#8CA387" opacity="0.85" />
      <ellipse cx="44" cy="80" rx="8.5" ry="11" transform="rotate(-20 44 80)" fill="#B6C7B2" opacity="0.9" />
      <ellipse cx="70" cy="54" rx="8" ry="10.5" transform="rotate(10 70 54)" fill="#8CA387" opacity="0.82" />
      <ellipse cx="102" cy="34" rx="7.5" ry="9.5" transform="rotate(35 102 34)" fill="#B6C7B2" opacity="0.85" />
      <g transform="translate(52, 114)">
        <path d="M0 -20C6 -10 6 0 0 6C-6 0 -6 -10 0 -20Z" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <path d="M18 -6C10 2 2 4 -4 0C0 -8 8 -10 18 -6Z" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <path d="M-18 -6C-10 2 -2 4 4 0C0 -8 -8 -10 -18 -6Z" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <circle cx="0" cy="-1" r="2.6" fill="#E7C983" />
      </g>
      <circle cx="96" cy="72" r="11" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
      <circle cx="96" cy="72" r="3.5" fill="#E7C983" />
      <circle cx="156" cy="13" r="2.2" fill="#D8B36A" />
    </svg>
  );
};

/** Monogram Crest (R & E) encircled by a minimal matte gold botanical wreath */
export const MonogramCrest: React.FC<OrnamentProps> = ({ className = 'w-20 h-20' }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`}>
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="42" stroke="#D8C49D" strokeWidth="0.9" strokeDasharray="2 3" />
      <circle cx="48" cy="48" r="36" stroke="#C5A46D" strokeWidth="1.2" />
      <path d="M48 4V10M45.5 7H50.5" stroke="#C5A46D" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M48 87L51 90L48 93L45 90L48 87Z" stroke="#C5A46D" strokeWidth="1" fill="#FFFFFF" />
    </svg>
    <span className="absolute font-heading text-lg font-semibold tracking-[0.14em] text-[#493A2A]">
      R<span className="text-[#C5A46D] font-script text-xl mx-0.5">&amp;</span>E
    </span>
  </div>
);

/** Refined horizontal matte gold divider with filigree diamond */
export const GoldDivider: React.FC<OrnamentProps> = ({ className = '' }) => (
  <div
    className={`flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto ${className}`}
    aria-hidden="true"
  >
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D8C49D] to-[#C5A46D]" />
    <span className="w-1 h-1 rounded-full bg-[#D8C49D]" />
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1L13 7L7 13L1 7L7 1Z" stroke="#C5A46D" strokeWidth="1.1" />
      <circle cx="7" cy="7" r="1.6" fill="#C5A46D" />
    </svg>
    <span className="w-1 h-1 rounded-full bg-[#D8C49D]" />
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D8C49D] to-[#C5A46D]" />
  </div>
);

/** Minimal church architectural line icon in matte gold */
export const ChurchLineIcon: React.FC<OrnamentProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 4V11M17 7H23" stroke="#C5A46D" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M11 19L20 11L29 19" stroke="#C5A46D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 19V35H28V19" stroke="#C5A46D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 26L12 22M33 26L28 22M7 26V35H12M33 26V35H28" stroke="#D8C49D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17.5 35V28.5C17.5 27.1 18.6 26 20 26C21.4 26 22.5 27.1 22.5 28.5V35" stroke="#C5A46D" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);
