import React from 'react';
import { motion } from 'framer-motion';

export interface TulipPalette {
  outer: string;
  inner: string;
  highlight: string;
  stem: string;
  leaf: string;
}

export type TulipPageTheme =
  | 'welcome'
  | 'memories'
  | 'story'
  | 'openWhen'
  | 'voice'
  | 'bucket'
  | 'vision'
  | 'tickets'
  | 'secret'
  | 'letter'
  | 'finale';

const TULIP_THEMES: Record<
  TulipPageTheme,
  {
    primary: TulipPalette;
    secondary: TulipPalette;
    layout: 'single' | 'crossed' | 'curved' | 'trio' | 'leaning' | 'garland';
  }
> = {
  // Rose Pink single bloom for Secret Entrance
  welcome: {
    primary: { outer: '#E9A9BC', inner: '#D47B96', highlight: '#FCE8EF', stem: '#7A9A74', leaf: '#9BB894' },
    secondary: { outer: '#F8D7E3', inner: '#E9A9BC', highlight: '#FFF9F5', stem: '#7A9A74', leaf: '#B2CAA9' },
    layout: 'single',
  },
  // Blush Pink & Ivory crossed pressed tulips for Our Little Memories
  memories: {
    primary: { outer: '#F4B6C7', inner: '#DF8EA4', highlight: '#FFF5F8', stem: '#7F9E7A', leaf: '#A7C39F' },
    secondary: { outer: '#FBF2E6', inner: '#E9D6BE', highlight: '#FFFFFF', stem: '#7F9E7A', leaf: '#B7CEAF' },
    layout: 'crossed',
  },
  // Pastel Lavender & Lilac curved tulips for Our Story
  story: {
    primary: { outer: '#C9B2E6', inner: '#A687D1', highlight: '#F3EEFA', stem: '#759674', leaf: '#9EB89B' },
    secondary: { outer: '#E2D4F4', inner: '#BFA4E2', highlight: '#FAF7FD', stem: '#759674', leaf: '#B4CAB0' },
    layout: 'curved',
  },
  // Warm Peach-Apricot & Butter Cream tulips for Open When
  openWhen: {
    primary: { outer: '#F5B59B', inner: '#E38E6E', highlight: '#FDECE3', stem: '#7C9B74', leaf: '#A4BF9B' },
    secondary: { outer: '#FBE49D', inner: '#E8C468', highlight: '#FFF9E2', stem: '#7C9B74', leaf: '#B8CFAF' },
    layout: 'trio',
  },
  // Coral-Rose & Dusty Mauve leaning tulips for Voice Message
  voice: {
    primary: { outer: '#E88C9E', inner: '#C7657A', highlight: '#FBDCE3', stem: '#779573', leaf: '#9FB99A' },
    secondary: { outer: '#D2A1B8', inner: '#AF7993', highlight: '#F3E3EB', stem: '#779573', leaf: '#B3C8AE' },
    layout: 'leaning',
  },
  // Sunny Yellow & Mint-Sage morning tulips for Bucket List
  bucket: {
    primary: { outer: '#F7D47A', inner: '#E2B34B', highlight: '#FFF6D6', stem: '#769A72', leaf: '#9EC098' },
    secondary: { outer: '#F9B8A3', inner: '#E49078', highlight: '#FFEBE3', stem: '#769A72', leaf: '#B4CFAF' },
    layout: 'curved',
  },
  // Champagne-Gold & Pearl-Cream tulips for 2027 Vision Board
  vision: {
    primary: { outer: '#F4D39C', inner: '#DDB26A', highlight: '#FFF9EC', stem: '#729470', leaf: '#9BB998' },
    secondary: { outer: '#E5EFE1', inner: '#C4D7BE', highlight: '#FFFFFF', stem: '#729470', leaf: '#B2CAAF' },
    layout: 'trio',
  },
  // Dusty Rose-Quartz & Sugar-Pearl tulips for Scratch-Off Date Passes
  tickets: {
    primary: { outer: '#E99EB4', inner: '#CA6D89', highlight: '#FDF0F4', stem: '#749573', leaf: '#9DBB9A' },
    secondary: { outer: '#F5DFC2', inner: '#DFBE93', highlight: '#FFFBF3', stem: '#749573', leaf: '#B6CDAF' },
    layout: 'leaning',
  },
  // Deep Plum & Berry-Violet twilight tulips for Secret Room
  secret: {
    primary: { outer: '#9E689A', inner: '#7B4677', highlight: '#E9D6E8', stem: '#68856A', leaf: '#8FA990' },
    secondary: { outer: '#C586B2', inner: '#A15E8E', highlight: '#F3DFEE', stem: '#68856A', leaf: '#A2B9A2' },
    layout: 'crossed',
  },
  // Classic Cherry Red & Cream-White romantic tulips for Birthday Letter
  letter: {
    primary: { outer: '#C94A65', inner: '#9E2D45', highlight: '#F9D6DF', stem: '#73946F', leaf: '#9AB895' },
    secondary: { outer: '#FFF1E8', inner: '#EBD3C4', highlight: '#FFFFFF', stem: '#73946F', leaf: '#B2C9AD' },
    layout: 'trio',
  },
  // Festive Rainbow Pastel Garland for Grand Finale
  finale: {
    primary: { outer: '#E98FA6', inner: '#C95A77', highlight: '#FCE8EF', stem: '#799974', leaf: '#A3C09D' },
    secondary: { outer: '#F6D17A', inner: '#DFAD45', highlight: '#FFF6DA', stem: '#799974', leaf: '#B6CEAF' },
    layout: 'garland',
  },
};

/** Single customizable tulip head + stem + curved leaf */
const TulipStem: React.FC<{
  palette: TulipPalette;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  stemHeight?: number;
}> = ({ palette, x, y, scale = 1, rotate = 0, stemHeight = 64 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* Stem */}
    <path
      d={`M0 16 Q-3 ${16 + stemHeight * 0.5} 0 ${16 + stemHeight}`}
      stroke={palette.stem}
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />
    {/* Soft wrapping tulip leaves */}
    <path
      d={`M-1 ${16 + stemHeight * 0.85} C-16 ${16 + stemHeight * 0.55}, -19 ${16 + stemHeight * 0.2}, -5 ${16 + stemHeight * 0.15} C-4 ${16 + stemHeight * 0.45}, -2 ${16 + stemHeight * 0.65}, -1 ${16 + stemHeight * 0.85} Z`}
      fill={palette.leaf}
    />
    <path
      d={`M1 ${16 + stemHeight * 0.9} C15 ${16 + stemHeight * 0.62}, 17 ${16 + stemHeight * 0.3}, 5 ${16 + stemHeight * 0.25} C4 ${16 + stemHeight * 0.5}, 2 ${16 + stemHeight * 0.72}, 1 ${16 + stemHeight * 0.9} Z`}
      fill={palette.stem}
      fillOpacity="0.82"
    />
    {/* Center inner petal */}
    <path
      d="M0 -20 C10 -12, 12 8, 0 18 C-12 8, -10 -12, 0 -20 Z"
      fill={palette.inner}
    />
    {/* Left outer petal */}
    <path
      d="M-12 -14 C-18 -2, -14 16, 0 18 C-2 8, -3 -6, -12 -14 Z"
      fill={palette.outer}
    />
    {/* Right outer petal */}
    <path
      d="M12 -14 C18 -2, 14 16, 0 18 C2 8, 3 -6, 12 -14 Z"
      fill={palette.outer}
    />
    {/* Silky petal highlight */}
    <path
      d="M-7 -6 C-9 2, -6 10, -2 13"
      stroke={palette.highlight}
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.7"
    />
  </g>
);

/**
 * Unique tulip arrangement per page using distinct petal color palettes & layouts.
 */
export const UniquePageTulips: React.FC<{
  theme: TulipPageTheme;
  className?: string;
  flip?: boolean;
}> = ({ theme, className = 'w-28 h-28', flip = false }) => {
  const cfg = TULIP_THEMES[theme];
  const { primary, secondary, layout } = cfg;

  return (
    <svg
      viewBox="0 0 160 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      {layout === 'single' && (
        <TulipStem palette={primary} x={80} y={46} scale={1.15} rotate={-6} stemHeight={78} />
      )}

      {layout === 'crossed' && (
        <>
          <TulipStem palette={secondary} x={62} y={48} scale={0.95} rotate={-18} stemHeight={74} />
          <TulipStem palette={primary} x={98} y={46} scale={1.05} rotate={15} stemHeight={78} />
          <path
            d="M68 112 Q80 120 92 112"
            stroke="#E9A9BC"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {layout === 'curved' && (
        <>
          <TulipStem palette={secondary} x={54} y={56} scale={0.88} rotate={-22} stemHeight={66} />
          <TulipStem palette={primary} x={88} y={42} scale={1.08} rotate={6} stemHeight={82} />
        </>
      )}

      {layout === 'trio' && (
        <>
          <TulipStem palette={secondary} x={48} y={56} scale={0.82} rotate={-20} stemHeight={66} />
          <TulipStem palette={primary} x={112} y={58} scale={0.84} rotate={20} stemHeight={64} />
          <TulipStem palette={primary} x={80} y={40} scale={1.04} rotate={0} stemHeight={84} />
        </>
      )}

      {layout === 'leaning' && (
        <>
          <TulipStem palette={secondary} x={56} y={52} scale={0.92} rotate={-14} stemHeight={70} />
          <TulipStem palette={primary} x={96} y={44} scale={1.04} rotate={18} stemHeight={76} />
        </>
      )}

      {layout === 'garland' && (
        <>
          <TulipStem
            palette={{ outer: '#C9B2E6', inner: '#A687D1', highlight: '#F3EEFA', stem: '#799974', leaf: '#A3C09D' }}
            x={38}
            y={58}
            scale={0.78}
            rotate={-26}
            stemHeight={62}
          />
          <TulipStem palette={secondary} x={66} y={46} scale={0.9} rotate={-8} stemHeight={76} />
          <TulipStem palette={primary} x={96} y={46} scale={0.94} rotate={10} stemHeight={76} />
          <TulipStem
            palette={{ outer: '#F5B59B', inner: '#E38E6E', highlight: '#FDECE3', stem: '#799974', leaf: '#A3C09D' }}
            x={124}
            y={60}
            scale={0.78}
            rotate={26}
            stemHeight={60}
          />
        </>
      )}
    </svg>
  );
};

/**
 * Big boutique-wrapped multi-color Tulip Bouquet centerpiece for the Happy Birthday page.
 */
export const GrandTulipBouquet: React.FC<{
  recipientName: string;
  onShake?: () => void;
}> = ({ recipientName, onShake }) => {
  const bouquetTulips: Array<{
    palette: TulipPalette;
    x: number;
    y: number;
    scale: number;
    rotate: number;
  }> = [
    // Back row
    {
      palette: { outer: '#C9B2E6', inner: '#A687D1', highlight: '#F3EEFA', stem: '#759674', leaf: '#9EB89B' },
      x: 112,
      y: 78,
      scale: 0.92,
      rotate: -28,
    },
    {
      palette: { outer: '#FBE08E', inner: '#E2B649', highlight: '#FFF8DB', stem: '#759674', leaf: '#9EB89B' },
      x: 146,
      y: 62,
      scale: 0.96,
      rotate: -12,
    },
    {
      palette: { outer: '#FFF1E6', inner: '#E8CFC0', highlight: '#FFFFFF', stem: '#759674', leaf: '#A8C2A2' },
      x: 186,
      y: 60,
      scale: 0.98,
      rotate: 8,
    },
    {
      palette: { outer: '#F5B29A', inner: '#DF8A6B', highlight: '#FFEBE3', stem: '#759674', leaf: '#9EB89B' },
      x: 222,
      y: 78,
      scale: 0.92,
      rotate: 26,
    },
    // Middle row
    {
      palette: { outer: '#F8C5D4', inner: '#DF8EA4', highlight: '#FFF6F8', stem: '#6E8F6B', leaf: '#A4C19F' },
      x: 92,
      y: 108,
      scale: 0.94,
      rotate: -34,
    },
    {
      palette: { outer: '#C94A65', inner: '#9E2D45', highlight: '#F9D6DF', stem: '#6E8F6B', leaf: '#9BB996' },
      x: 130,
      y: 94,
      scale: 1.04,
      rotate: -16,
    },
    {
      palette: { outer: '#F39CB2', inner: '#D46D88', highlight: '#FCE8EF', stem: '#6E8F6B', leaf: '#A4C19F' },
      x: 168,
      y: 84,
      scale: 1.1,
      rotate: 0,
    },
    {
      palette: { outer: '#D7BDF2', inner: '#B290DB', highlight: '#F6F0FD', stem: '#6E8F6B', leaf: '#9BB996' },
      x: 205,
      y: 94,
      scale: 1.02,
      rotate: 16,
    },
    {
      palette: { outer: '#C94A65', inner: '#9E2D45', highlight: '#F9D6DF', stem: '#6E8F6B', leaf: '#A4C19F' },
      x: 242,
      y: 110,
      scale: 0.92,
      rotate: 34,
    },
    // Front blooms nestled against the wrapping
    {
      palette: { outer: '#FFF3E8', inner: '#EAD0BE', highlight: '#FFFFFF', stem: '#6B8B68', leaf: '#9AB895' },
      x: 116,
      y: 130,
      scale: 0.95,
      rotate: -20,
    },
    {
      palette: { outer: '#F8D7E3', inner: '#E39AB1', highlight: '#FFF9FB', stem: '#6B8B68', leaf: '#9AB895' },
      x: 168,
      y: 122,
      scale: 1.06,
      rotate: 4,
    },
    {
      palette: { outer: '#F8CE7C', inner: '#DFA944', highlight: '#FFF6DC', stem: '#6B8B68', leaf: '#9AB895' },
      x: 218,
      y: 130,
      scale: 0.95,
      rotate: 22,
    },
  ];

  return (
    <motion.button
      type="button"
      onClick={onShake}
      whileHover={{ scale: 1.03, rotate: 1 }}
      whileTap={{ scale: 0.97, rotate: -2 }}
      aria-label={`Bouquet of colorful tulips for ${recipientName}. Tap for a petal flutter`}
      className="group relative mx-auto block w-full max-w-[330px] cursor-pointer focus:outline-none"
    >
      <svg
        viewBox="0 0 336 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full drop-shadow-[0_18px_30px_rgba(121,92,89,0.16)]"
      >
        {/* Soft blush aura behind bouquet */}
        <ellipse cx="168" cy="145" rx="132" ry="118" fill="#FCE8EF" fillOpacity="0.65" />

        {/* Back wrapping paper cone */}
        <path
          d="M52 154 Q168 104 284 154 L214 316 Q168 336 122 316 Z"
          fill="#F6E6DC"
          stroke="#E3C7B8"
          strokeWidth="2"
        />
        <path
          d="M72 156 Q168 118 264 156"
          stroke="#FFF9F5"
          strokeWidth="4"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />

        {/* All 12 colorful tulip blooms & lush foliage */}
        {bouquetTulips.map((t, i) => (
          <TulipStem
            key={i}
            palette={t.palette}
            x={t.x}
            y={t.y}
            scale={t.scale}
            rotate={t.rotate}
            stemHeight={105}
          />
        ))}

        {/* Front layered blush-cream wrapping folds */}
        <path
          d="M66 174 L168 232 L270 174 L210 318 Q168 338 126 318 Z"
          fill="#FCE8EF"
          stroke="#E9A9BC"
          strokeWidth="2"
        />
        <path
          d="M66 174 L148 250 L126 318 Z"
          fill="#F8D7E3"
          fillOpacity="0.7"
        />
        <path
          d="M270 174 L188 250 L210 318 Z"
          fill="#F8D7E3"
          fillOpacity="0.5"
        />

        {/* Satin Ribbon Band & Coquette Bow */}
        <path
          d="M128 242 Q168 258 208 242 L203 258 Q168 272 133 258 Z"
          fill="#B94763"
          fillOpacity="0.88"
        />
        {/* Bow tails */}
        <path d="M161 255 C144 278, 126 300, 114 316 C126 314, 134 308, 140 318 C150 298, 160 274, 166 258" fill="#E9A9BC" />
        <path d="M175 255 C192 278, 210 300, 222 316 C210 314, 202 308, 196 318 C186 298, 176 274, 170 258" fill="#E9A9BC" />
        {/* Bow loops */}
        <path d="M164 248 C136 218, 102 222, 105 246 C108 268, 142 264, 164 252 Z" fill="#E9A9BC" stroke="#B94763" strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M172 248 C200 218, 234 222, 231 246 C228 268, 194 264, 172 252 Z" fill="#E9A9BC" stroke="#B94763" strokeOpacity="0.3" strokeWidth="1.5" />
        <rect x="158" y="241" width="20" height="18" rx="7" fill="#D4748D" />

        {/* Little hanging stationery gift tag */}
        <g transform="translate(208 258) rotate(12)">
          <line x1="0" y1="-10" x2="10" y2="6" stroke="#B94763" strokeWidth="1.5" />
          <rect x="4" y="4" width="66" height="34" rx="7" fill="#FFF9F5" stroke="#E9A9BC" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2.2" fill="#E9A9BC" />
          <text
            x="38"
            y="25"
            textAnchor="middle"
            fill="#B94763"
            fontSize="13"
            fontFamily="Caveat, cursive"
            fontWeight="600"
          >
            For {recipientName} ♡
          </text>
        </g>

        {/* Tiny floating sparkles around the blooms */}
        <path d="M64 84L67 92L75 95L67 98L64 106L61 98L53 95L61 92Z" fill="#E7B978" />
        <path d="M276 74L278 80L284 82L278 84L276 90L274 84L268 82L274 80Z" fill="#E9A9BC" />
        <circle cx="88" cy="56" r="3" fill="#C9B2E6" />
        <circle cx="252" cy="52" r="3" fill="#F6D17A" />
      </svg>

      <span className="font-hand mt-1 block text-center text-lg text-[#B94763]/85 transition-opacity group-hover:opacity-100">
        Tap the tulips for a birthday sparkle ♡
      </span>
    </motion.button>
  );
};
