import React from 'react';

interface OrnamentProps {
  className?: string;
}

/** Refined minimal Christian cross in matte gold */
export const GoldCross: React.FC<OrnamentProps> = ({ className = 'w-6 h-8' }) => (
  <svg
    viewBox="0 0 32 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 3V41M7 14H25"
      stroke="#C5A46D"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="16" cy="14" r="1.8" fill="#C5A46D" />
    <path
      d="M16 1V3M16 41V43M5 14H7M25 14H27"
      stroke="#D8C49D"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

/** Minimal horizontal matte gold divider with center diamond */
export const GoldDivider: React.FC<OrnamentProps> = ({ className = '' }) => (
  <div
    className={`flex items-center justify-center gap-3 w-full max-w-[220px] mx-auto ${className}`}
    aria-hidden="true"
  >
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D8C49D] to-[#C5A46D]" />
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M5 0.5L9.5 5L5 9.5L0.5 5L5 0.5Z" stroke="#C5A46D" strokeWidth="1" />
      <circle cx="5" cy="5" r="1.2" fill="#C5A46D" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D8C49D] to-[#C5A46D]" />
  </div>
);

/** Minimal botanical floral corner illustration in matte gold */
export const FloralCorner: React.FC<OrnamentProps & { flip?: 'x' | 'y' | 'xy' }> = ({
  className = 'w-20 h-20',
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
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      {/* Delicate corner stem */}
      <path
        d="M10 108C12 72 28 38 68 18C82 11 96 9 110 10"
        stroke="#D8C49D"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Minimal leaves */}
      <path
        d="M28 62C22 50 26 38 36 34C38 45 34 56 28 62Z"
        stroke="#C5A46D"
        strokeWidth="0.9"
        fill="none"
      />
      <path
        d="M46 36C44 24 52 16 62 15C61 25 54 33 46 36Z"
        stroke="#C5A46D"
        strokeWidth="0.9"
        fill="none"
      />
      <path
        d="M18 82C10 74 10 62 18 56C22 65 22 75 18 82Z"
        stroke="#D8C49D"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Small blossom */}
      <circle cx="80" cy="14" r="2.2" stroke="#C5A46D" strokeWidth="0.9" />
      <circle cx="93" cy="11" r="1.4" fill="#D8C49D" />
      <circle cx="14" cy="95" r="1.6" fill="#D8C49D" />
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
