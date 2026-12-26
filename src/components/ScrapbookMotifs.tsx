import React from 'react';

interface WashiTapeProps {
  variant?: 'blush' | 'lavender' | 'cream' | 'cherry';
  className?: string;
}

export const WashiTape: React.FC<WashiTapeProps> = ({ variant = 'blush', className = '' }) => {
  const styles: Record<NonNullable<WashiTapeProps['variant']>, string> = {
    blush:
      'bg-[#f5cdd7]/80 border-[#eab7c4]/50 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.28),rgba(255,255,255,0.28)_6px,transparent_6px,transparent_12px)]',
    lavender:
      'bg-[#dcd2ee]/80 border-[#c9bbe4]/50 bg-[radial-gradient(rgba(255,255,255,0.55)_1.5px,transparent_1.5px)] [background-size:10px_10px]',
    cream:
      'bg-[#f3e7d8]/85 border-[#dfd0bc]/50 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.35),rgba(255,255,255,0.35)_4px,transparent_4px,transparent_9px)]',
    cherry:
      'bg-[#e89aa8]/75 border-[#d67b8c]/50 bg-[radial-gradient(rgba(255,248,245,0.55)_1.2px,transparent_1.2px)] [background-size:8px_8px]',
  };

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-6 w-24 border-x border-dashed backdrop-blur-[1px] shadow-xs ${styles[variant]} ${className}`}
      style={{
        clipPath:
          'polygon(2% 0%, 98% 2%, 100% 25%, 97% 50%, 100% 78%, 98% 100%, 2% 98%, 0% 75%, 3% 48%, 0% 22%)',
      }}
    />
  );
};

export const RibbonBow: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-9',
  color = '#E58FA2',
}) => (
  <svg
    viewBox="0 0 100 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left & right tails */}
    <path
      d="M44 37C34 46 25 58 17 66C23 66 28 63 32 67C37 58 43 47 47 40"
      fill={color}
      fillOpacity="0.82"
    />
    <path
      d="M56 37C66 46 75 58 83 66C77 66 72 63 68 67C63 58 57 47 53 40"
      fill={color}
      fillOpacity="0.82"
    />
    {/* Left loop */}
    <path
      d="M47 34C34 14 10 12 9 28C8 43 32 45 47 37Z"
      fill={color}
      stroke="#9E2A3D"
      strokeOpacity="0.22"
      strokeWidth="1.5"
    />
    <path d="M41 34C31 24 19 24 18 30" stroke="#FFF8F5" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
    {/* Right loop */}
    <path
      d="M53 34C66 14 90 12 91 28C92 43 68 45 53 37Z"
      fill={color}
      stroke="#9E2A3D"
      strokeOpacity="0.22"
      strokeWidth="1.5"
    />
    <path d="M59 34C69 24 81 24 82 30" stroke="#FFF8F5" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
    {/* Knot */}
    <rect x="43" y="28" width="14" height="14" rx="6" fill={color} stroke="#9E2A3D" strokeOpacity="0.25" strokeWidth="1.5" />
  </svg>
);

export const FloralSprig: React.FC<{ className?: string; flip?: boolean }> = ({
  className = 'w-20 h-20',
  flip = false,
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M20 104C38 78 58 54 92 24"
      stroke="#8FA88B"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M42 74C28 70 22 58 29 50C38 50 45 61 42 74Z" fill="#CFE0CA" />
    <path d="M59 56C72 60 82 54 83 45C73 41 62 47 59 56Z" fill="#C4D8BE" />
    <path d="M35 84C46 92 58 88 61 79C50 75 39 77 35 84Z" fill="#D9E6D4" />
    {/* Small blush blossom 1 */}
    <g transform="translate(88 26)">
      <circle cx="0" cy="-9" r="6.5" fill="#F4C7D2" />
      <circle cx="9" cy="-2" r="6.5" fill="#F8D7DF" />
      <circle cx="5" cy="8" r="6.5" fill="#F4C7D2" />
      <circle cx="-6" cy="8" r="6.5" fill="#F8D7DF" />
      <circle cx="-9" cy="-2" r="6.5" fill="#F4C7D2" />
      <circle cx="0" cy="0" r="4.2" fill="#F1C97D" />
    </g>
    {/* Lavender blossom 2 */}
    <g transform="translate(55 34) scale(0.75)">
      <circle cx="0" cy="-9" r="6.5" fill="#DDD2EE" />
      <circle cx="9" cy="-2" r="6.5" fill="#E8E0F4" />
      <circle cx="5" cy="8" r="6.5" fill="#DDD2EE" />
      <circle cx="-6" cy="8" r="6.5" fill="#E8E0F4" />
      <circle cx="-9" cy="-2" r="6.5" fill="#DDD2EE" />
      <circle cx="0" cy="0" r="4" fill="#F1C97D" />
    </g>
    {/* Tiny buds */}
    <circle cx="71" cy="70" r="3" fill="#F2B5C4" />
    <circle cx="28" cy="40" r="2.5" fill="#D8CBEB" />
  </svg>
);

export const RippedPaperDivider: React.FC<{
  fillTop?: string;
  fillBottom?: string;
  className?: string;
}> = ({ fillTop = 'transparent', fillBottom = '#FAF2EB', className = '' }) => (
  <div className={`w-full overflow-hidden leading-none select-none ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 1440 54"
      preserveAspectRatio="none"
      className="block h-8 w-full sm:h-11"
    >
      <rect width="1440" height="54" fill={fillTop} />
      <path
        d="M0,26 L38,18 L76,29 L115,15 L154,27 L195,19 L232,31 L274,17 L315,28 L356,14 L398,25 L438,17 L480,30 L521,16 L563,27 L605,15 L648,29 L690,18 L732,28 L774,15 L816,27 L858,18 L900,30 L942,16 L985,26 L1026,15 L1068,28 L1110,17 L1152,29 L1194,16 L1236,27 L1278,18 L1320,29 L1362,16 L1404,26 L1440,20 L1440,54 L0,54 Z"
        fill={fillBottom}
      />
    </svg>
  </div>
);

export const WaxSeal: React.FC<{
  monogram?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ monogram = '♡', className = '', size = 'md' }) => {
  const sizes = {
    sm: 'w-11 h-11 text-sm',
    md: 'w-14 h-14 text-lg',
    lg: 'w-16 h-16 text-xl',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shadow-md select-none ${sizes[size]} ${className}`}
      style={{
        background: 'radial-gradient(circle at 35% 30%, #de5a6f 0%, #c93b52 58%, #9b2639 100%)',
        boxShadow:
          '0 6px 14px rgba(158, 42, 61, 0.35), inset 0 2px 4px rgba(255, 220, 226, 0.35), inset 0 -3px 6px rgba(92, 16, 28, 0.35)',
      }}
      aria-hidden="true"
    >
      <span className="absolute inset-1.5 rounded-full border border-[#fff2f4]/35" />
      <span className="font-display font-semibold text-[#FFF7F8] drop-shadow-xs">{monogram}</span>
    </div>
  );
};

export const SparkleDoodle: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 3C16.8 10.2 21.8 15.2 29 16C21.8 16.8 16.8 21.8 16 29C15.2 21.8 10.2 16.8 3 16C10.2 15.2 15.2 10.2 16 3Z"
      fill="#E5B97C"
      fillOpacity="0.8"
    />
  </svg>
);

export const LaceScallopDivider: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#F8D7E3',
}) => (
  <div className={`w-full overflow-hidden leading-none select-none ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="block h-5 w-full opacity-75">
      <defs>
        <pattern id="lace-scallop" x="0" y="0" width="40" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M0 14 Q10 26 20 14 Q30 26 40 14"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          <circle cx="10" cy="14" r="2" fill="#E9A9BC" />
          <circle cx="30" cy="14" r="2" fill="#E8DDF4" />
        </pattern>
      </defs>
      <rect width="1200" height="28" fill="url(#lace-scallop)" />
    </svg>
  </div>
);

export const PostageStamp: React.FC<{
  label?: string;
  sublabel?: string;
  className?: string;
}> = ({ label = 'JAN 05', sublabel = 'WITH LOVE ♡', className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none inline-flex flex-col items-center justify-center border-2 border-dashed border-[#E9A9BC] bg-[#FFF9F5] px-3 py-2 text-center shadow-xs select-none ${className}`}
  >
    <span className="font-ui text-[9px] font-bold tracking-[0.22em] text-[#B94763] uppercase">
      {label}
    </span>
    <span className="my-0.5 h-px w-8 bg-[#E9A9BC]/70" />
    <span className="font-hand text-sm leading-none text-[#795C59]">{sublabel}</span>
  </div>
);

export const EditorialDividerHeading: React.FC<{
  eyebrow: string;
  title: string;
  subtitle: string;
  headingId: string;
}> = ({ eyebrow, title, subtitle, headingId }) => (
  <div className="mx-auto mb-12 max-w-2xl text-center">
    <span className="font-ui mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#E9A9BC]/45 bg-[#FFF9F5]/85 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#B94763] uppercase shadow-xs">
      <span className="h-1.5 w-1.5 rounded-full bg-[#E9A9BC]" />
      {eyebrow}
      <span className="h-1.5 w-1.5 rounded-full bg-[#E9A9BC]" />
    </span>
    <h2
      id={headingId}
      className="font-display mb-3 text-4xl font-semibold tracking-tight text-[#4C3634] sm:text-5xl"
    >
      {title}
    </h2>
    <p className="font-body text-sm leading-relaxed text-[#795C59] sm:text-base">{subtitle}</p>
  </div>
);


