import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Top Reference Motif: White Cross with Matte Gold Outline over Soft Floral & Eucalyptus Cluster
 */
export const GoldOutlinedCrossCluster: React.FC<OrnamentProps> = ({ className = 'w-28 h-24' }) => (
  <svg
    viewBox="0 0 140 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft matte-gold wash */}
    <circle cx="70" cy="54" r="38" fill="#D8C49D" opacity="0.14" />

    {/* Eucalyptus & Hydrangea Cluster behind Cross */}
    <path d="M26 74C38 56 54 44 70 42C86 44 102 56 114 74" stroke="#D8C49D" strokeWidth="1" strokeLinecap="round" />
    <ellipse cx="34" cy="64" rx="9" ry="12" transform="rotate(-35 34 64)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <ellipse cx="48" cy="48" rx="8" ry="10.5" transform="rotate(-15 48 48)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
    <ellipse cx="106" cy="64" rx="9" ry="12" transform="rotate(35 106 64)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <ellipse cx="92" cy="48" rx="8" ry="10.5" transform="rotate(15 92 48)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />

    {/* White Blossoms */}
    <circle cx="52" cy="66" r="10" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <circle cx="52" cy="66" r="3" fill="#D8C49D" />
    <circle cx="88" cy="66" r="10" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <circle cx="88" cy="66" r="3" fill="#D8C49D" />

    {/* Gold-Outlined White Cross */}
    <path
      d="M64 14H76V40H100V52H76V96H64V52H40V40H64V14Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="2"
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
 * Bottom-Left Reference Motif: Golden Chalice nestled in White Roses & Eucalyptus
 */
export const GoldenChaliceOrnament: React.FC<OrnamentProps> = ({ className = 'w-24 h-28' }) => (
  <svg
    viewBox="0 0 120 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="76" r="36" fill="#D8C49D" opacity="0.12" />

    {/* Eucalyptus leaves behind chalice */}
    <ellipse cx="28" cy="96" rx="8" ry="11" transform="rotate(-35 28 96)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
    <ellipse cx="92" cy="96" rx="8" ry="11" transform="rotate(35 92 96)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
    <ellipse cx="36" cy="78" rx="6.5" ry="9" transform="rotate(-20 36 78)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <ellipse cx="84" cy="78" rx="6.5" ry="9" transform="rotate(20 84 78)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />

    {/* Sacred Host rising above Chalice */}
    <circle cx="60" cy="24" r="11" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.4" />
    <path d="M60 18V30M54.5 24H65.5" stroke="#D8C49D" strokeWidth="1.1" strokeLinecap="round" />

    {/* Detailed Golden Chalice */}
    <path
      d="M40 42H80C80 58 72 68 60 68C48 68 40 58 40 42Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M43 48H77" stroke="#D8C49D" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M40 42C45 45 75 45 80 42" stroke="#C5A46D" strokeWidth="1" />
    {/* Stem & ornate node */}
    <path d="M60 68V98" stroke="#C5A46D" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="60" cy="81" rx="5.5" ry="4" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.4" />
    {/* Base */}
    <path
      d="M42 106C45 100 52 98 60 98C68 98 75 100 78 106H42Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <line x1="39" y1="108" x2="81" y2="108" stroke="#C5A46D" strokeWidth="1.5" strokeLinecap="round" />

    {/* White Roses at Chalice Base */}
    <g transform="translate(38, 108)">
      <circle cx="0" cy="0" r="10" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
      <path d="M-5 -1C-3 -5 3 -5 5 -1C5 3 -1 5 -4 2" stroke="#C5A46D" strokeWidth="0.9" strokeLinecap="round" />
    </g>
    <g transform="translate(82, 108)">
      <circle cx="0" cy="0" r="10" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
      <path d="M-5 -1C-3 -5 3 -5 5 -1C5 3 -1 5 -4 2" stroke="#C5A46D" strokeWidth="0.9" strokeLinecap="round" />
    </g>
    <circle cx="60" cy="114" r="7" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
  </svg>
);

/**
 * Bottom-Right Reference Motif: Golden IHS Monstrance Sunburst with Cross & Floral Base
 */
export const IhsMonstranceOrnament: React.FC<OrnamentProps> = ({ className = 'w-24 h-28' }) => (
  <svg
    viewBox="0 0 120 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="58" r="38" fill="#D8C49D" opacity="0.12" />

    {/* Top Cross of Monstrance */}
    <path d="M60 10V24M54 16H66" stroke="#C5A46D" strokeWidth="1.6" strokeLinecap="round" />

    {/* Sunburst Rays */}
    {Array.from({ length: 16 }).map((_, idx) => {
      const angle = (idx * 22.5 * Math.PI) / 180;
      const r1 = 20;
      const r2 = idx % 2 === 0 ? 34 : 28;
      const x1 = 60 + Math.cos(angle) * r1;
      const y1 = 54 + Math.sin(angle) * r1;
      const x2 = 60 + Math.cos(angle) * r2;
      const y2 = 54 + Math.sin(angle) * r2;
      return (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={idx % 2 === 0 ? '#C5A46D' : '#D8C49D'}
          strokeWidth={idx % 2 === 0 ? '1.3' : '0.9'}
          strokeLinecap="round"
        />
      );
    })}

    {/* Inner Sunburst Ring & IHS Host */}
    <circle cx="60" cy="54" r="19" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.5" />
    <circle cx="60" cy="54" r="14" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
    <text
      x="60"
      y="57.5"
      textAnchor="middle"
      fill="#C5A46D"
      fontSize="10"
      fontFamily="Cormorant Garamond, serif"
      fontWeight="700"
      letterSpacing="1"
    >
      IHS
    </text>

    {/* Monstrance Stem & Base */}
    <path d="M60 73V102" stroke="#C5A46D" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="60" cy="86" rx="5" ry="3.5" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.3" />
    <path
      d="M44 108C47 103 53 101 60 101C67 101 73 103 76 108H44Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />

    {/* White Roses & Eucalyptus at Base */}
    <ellipse cx="32" cy="102" rx="7.5" ry="10" transform="rotate(-30 32 102)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
    <ellipse cx="88" cy="102" rx="7.5" ry="10" transform="rotate(30 88 102)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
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
    {/* Subtle halo rays */}
    <path d="M40 6V13M26 11L30 16M54 11L50 16" stroke="#D8C49D" strokeWidth="1" strokeLinecap="round" />
    {/* Dove Wings & Body */}
    <path
      d="M40 24C34 15 18 14 10 22C18 24 25 28 31 35C22 36 15 41 12 48C22 47 32 45 38 41C42 46 47 51 54 54C52 46 49 41 46 37C55 34 63 26 68 18C57 18 47 20 40 24Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Olive twig in beak */}
    <path d="M68 18L76 22" stroke="#C5A46D" strokeWidth="1" strokeLinecap="round" />
    <ellipse cx="73" cy="19" rx="2.5" ry="1.3" transform="rotate(-25 73 19)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="0.9" />
  </svg>
);

/**
 * Signature Double Matte Gold Arch with Cross, Sacred Host, Chalice & Wheat
 */
export const SacredArchEmblem: React.FC<OrnamentProps> = ({ className = 'w-28 h-36' }) => (
  <svg
    viewBox="0 0 140 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="42" cy="48" r="1.4" fill="#D8C49D" />
    <circle cx="98" cy="44" r="1.6" fill="#D8C49D" />
    <path d="M52 28L53 31L56 32L53 33L52 36L51 33L48 32L51 31L52 28Z" fill="#D8C49D" />
    <path d="M90 30L91 32.5L93.5 33.5L91 34.5L90 37L89 34.5L86.5 33.5L89 32.5L90 30Z" fill="#D8C49D" />

    <path
      d="M22 146V64C22 37.5 43.5 16 70 16C96.5 16 118 37.5 118 64V146"
      stroke="#C5A46D"
      strokeWidth="1.6"
    />
    <path
      d="M28 146V65C28 41.8 46.8 23 70 23C93.2 23 112 41.8 112 65V146"
      stroke="#D8C49D"
      strokeWidth="1.1"
    />
    <ellipse cx="70" cy="148" rx="54" ry="7" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.3" />
    <path d="M70 36V70M58 49H82" stroke="#C5A46D" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="70" cy="49" r="2.3" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.2" />
    <circle cx="70" cy="87" r="10.5" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.4" />
    <path d="M70 81.5V92.5M65 87H75" stroke="#D8C49D" strokeWidth="1.1" strokeLinecap="round" />
    <path
      d="M57 103H83C83 113 77.5 120 70 120C62.5 120 57 113 57 103Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M70 120V139" stroke="#C5A46D" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="70" cy="129" r="2.8" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.2" />
    <path
      d="M58 143C60.5 139.8 64.5 138.8 70 138.8C75.5 138.8 79.5 139.8 82 143H58Z"
      fill="#FFFFFF"
      stroke="#C5A46D"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M47 143C44 130 41 118 37 106" stroke="#C5A46D" strokeWidth="1.1" strokeLinecap="round" />
    <ellipse cx="38" cy="112" rx="2.2" ry="4.5" transform="rotate(-25 38 112)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <ellipse cx="42" cy="121" rx="2.2" ry="4.5" transform="rotate(-20 42 121)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <path d="M93 143C96 131 100 120 104 109" stroke="#C5A46D" strokeWidth="1.1" strokeLinecap="round" />
    <circle cx="96" cy="134" r="3" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
    <circle cx="101" cy="129" r="2.8" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
  </svg>
);

/**
 * Botanical White Lily, Rose & Eucalyptus Garland
 */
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
        stroke="#C5A46D"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M28 146C38 106 62 72 104 46"
        stroke="#D8C49D"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <ellipse cx="26" cy="108" rx="9" ry="12" transform="rotate(-35 26 108)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
      <ellipse cx="44" cy="80" rx="8.5" ry="11" transform="rotate(-20 44 80)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />
      <ellipse cx="70" cy="54" rx="8" ry="10.5" transform="rotate(10 70 54)" fill="#FFFFFF" stroke="#D8C49D" strokeWidth="1" />
      <ellipse cx="102" cy="34" rx="7.5" ry="9.5" transform="rotate(35 102 34)" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1" />

      <g transform="translate(52, 114)">
        <path d="M0 -20C6 -10 6 0 0 6C-6 0 -6 -10 0 -20Z" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <path d="M18 -6C10 2 2 4 -4 0C0 -8 8 -10 18 -6Z" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <path d="M-18 -6C-10 2 -2 4 4 0C0 -8 -8 -10 -18 -6Z" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <circle cx="0" cy="-1" r="2.2" fill="#C5A46D" />
      </g>

      <g transform="translate(96, 72)">
        <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke="#C5A46D" strokeWidth="1.1" />
        <path d="M-7 -2C-4 -7 4 -7 7 -2C7 4 -2 7 -6 3" stroke="#C5A46D" strokeWidth="1" strokeLinecap="round" />
      </g>

      <circle cx="156" cy="13" r="2" fill="#C5A46D" />
      <circle cx="18" cy="148" r="2" fill="#C5A46D" />
      <path d="M124 54L125.5 58L129.5 59.5L125.5 61L124 65L122.5 61L118.5 59.5L122.5 58L124 54Z" fill="#D8C49D" />
    </svg>
  );
};

/** Monogram Crest (R & E) encircled by a minimal matte gold botanical wreath */
export const MonogramCrest: React.FC<OrnamentProps> = ({ className = 'w-22 h-22' }) => (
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

/** Architectural corner bracket for luxury letterpress frames */
export const CornerBracket: React.FC<OrnamentProps & { position: 'tl' | 'tr' | 'bl' | 'br' }> = ({
  position,
  className = 'w-6 h-6',
}) => {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'rotate-90'
        : position === 'br'
          ? 'rotate-180'
          : '-rotate-90';

  return (
    <svg viewBox="0 0 28 28" fill="none" className={`${rotation} ${className}`} aria-hidden="true">
      <path d="M1 27V1H27" stroke="#C5A46D" strokeWidth="1.4" />
      <path d="M6 22V6H22" stroke="#D8C49D" strokeWidth="0.9" />
      <circle cx="6" cy="6" r="1.4" fill="#C5A46D" />
    </svg>
  );
};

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
    <path
      d="M11 19L20 11L29 19"
      stroke="#C5A46D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 19V35H28V19"
      stroke="#C5A46D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 26L12 22M33 26L28 22M7 26V35H12M33 26V35H28"
      stroke="#D8C49D"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 35V28.5C17.5 27.1 18.6 26 20 26C21.4 26 22.5 27.1 22.5 28.5V35"
      stroke="#C5A46D"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);
