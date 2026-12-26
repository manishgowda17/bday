import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Music, RotateCcw, Sparkles, VolumeX } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { BirthdaySongHandle, playUploadedBirthdaySong } from '../utils/birthdaySongPlayer';
import { CrackerBurst, launchCrackerShow } from './CelebrationEffects';
import { EditorialDividerHeading, FloralSprig, RibbonBow, SparkleDoodle } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

const CANDLE_POSITIONS = [104, 132, 160, 188, 216];

const CRACKER_BURSTS = [
  { top: '12%', left: '10%', color: '#E7B978', accent: '#B94763', delay: 0.05, size: 116 },
  { top: '14%', right: '11%', color: '#B94763', accent: '#F8D7E3', delay: 0.3, size: 124 },
  { top: '34%', left: '6%', color: '#9B72BA', accent: '#E8DDF4', delay: 0.6, size: 104 },
  { top: '36%', right: '7%', color: '#E9A9BC', accent: '#E7B978', delay: 0.9, size: 112 },
  { top: '8%', left: '46%', color: '#E7B978', accent: '#E9A9BC', delay: 1.2, size: 120 },
  { top: '58%', left: '12%', color: '#B94763', accent: '#E7B978', delay: 1.5, size: 96 },
  { top: '56%', right: '12%', color: '#9B72BA', accent: '#F8D7E3', delay: 1.8, size: 98 },
];

interface Stage7SurpriseProps {
  reducedMotion?: boolean;
  onPauseBackgroundMusic?: () => void;
}

export const Stage7Surprise: React.FC<Stage7SurpriseProps> = ({
  reducedMotion = false,
  onPauseBackgroundMusic,
}) => {
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true, true, true]);
  const [wishMade, setWishMade] = useState(false);
  const [showFloatingHearts, setShowFloatingHearts] = useState(false);
  const [songPlaying, setSongPlaying] = useState(false);
  const [songMissing, setSongMissing] = useState(false);
  const timeoutsRef = useRef<number[]>([]);
  const songHandleRef = useRef<BirthdaySongHandle | null>(null);
  const osReducedMotion = useReducedMotion();
  const isReduced = reducedMotion || Boolean(osReducedMotion);

  const allOut = candlesLit.every((lit) => !lit);

  const clearScheduledBursts = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };

  const stopBirthdaySong = () => {
    if (songHandleRef.current) {
      songHandleRef.current.stop();
      songHandleRef.current = null;
    }
    setSongPlaying(false);
  };

  const startBirthdaySong = () => {
    stopBirthdaySong();
    onPauseBackgroundMusic?.();
    setSongMissing(false);
    setSongPlaying(true);
    songHandleRef.current = playUploadedBirthdaySong({
      audioSrc: birthdayConfig.grandFinale.songAudioSrc,
      onEnded: () => {
        songHandleRef.current = null;
        setSongPlaying(false);
      },
      onMissingFile: () => {
        songHandleRef.current = null;
        setSongPlaying(false);
        setSongMissing(true);
      },
    });
  };

  const scheduleBurst = (fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timeoutsRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      clearScheduledBursts();
      if (songHandleRef.current) {
        songHandleRef.current.stop();
      }
    };
  }, []);

  const launchCelebrationAndFireworks = () => {
    if (isReduced) return;
    clearScheduledBursts();
    launchCrackerShow('finale', scheduleBurst);
  };

  const toggleSingleCandle = (idx: number) => {
    const next = [...candlesLit];
    next[idx] = !next[idx];
    setCandlesLit(next);

    if (next.every((lit) => !lit) && !wishMade) {
      setWishMade(true);
      setShowFloatingHearts(true);
      launchCelebrationAndFireworks();
      // Start synchronously inside click event so browser audio/voice is always allowed
      startBirthdaySong();
    }
  };

  const handleRelight = () => {
    clearScheduledBursts();
    stopBirthdaySong();
    setCandlesLit([true, true, true, true, true]);
    setWishMade(false);
    setShowFloatingHearts(false);
  };

  return (
    <section
      id="surprise-stage"
      className="relative overflow-hidden bg-gradient-to-b from-[#FCE8EF]/65 via-[#F8D7E3]/55 to-[#E8DDF4]/65 px-5 py-24 sm:px-8 sm:py-28"
      aria-labelledby="surprise-heading"
    >
      <FloralSprig className="pointer-events-none absolute top-6 left-2 w-24 opacity-60 sm:left-10 sm:w-36" />
      <FloralSprig
        flip
        className="pointer-events-none absolute top-6 right-2 w-24 opacity-60 sm:right-10 sm:w-36"
      />
      {/* Rainbow Pastel Celebration Tulip Garlands */}
      <UniquePageTulips
        theme="finale"
        className="pointer-events-none absolute bottom-4 left-2 w-28 opacity-90 sm:bottom-8 sm:left-8 sm:w-40"
      />
      <UniquePageTulips
        theme="finale"
        flip
        className="pointer-events-none absolute right-2 bottom-4 w-28 opacity-90 sm:right-8 sm:bottom-8 sm:w-40"
      />

      {/* Celebratory floating hearts & firework star rings */}
      <AnimatePresence>
        {showFloatingHearts && !isReduced && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  y: '88%',
                  x: `${8 + ((i * 7.2) % 84)}%`,
                  opacity: 0,
                  scale: 0.65,
                }}
                animate={{
                  y: '-10%',
                  opacity: [0, 0.88, 0],
                  scale: [0.65, 1.15, 0.9],
                }}
                transition={{
                  duration: 4.5 + (i % 3),
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatDelay: 2.2,
                }}
                className="absolute"
              >
                <Heart
                  className="h-5 w-5"
                  style={{
                    color: i % 2 === 0 ? '#B94763' : '#9B72BA',
                    fill: i % 2 === 0 ? '#E9A9BC' : '#E8DDF4',
                  }}
                />
              </motion.div>
            ))}

            {/* Grand starburst cracker bursts */}
            {CRACKER_BURSTS.map((fw, idx) => (
              <div
                key={idx}
                style={{ top: fw.top, left: fw.left, right: fw.right }}
                className="absolute"
              >
                <CrackerBurst
                  color={fw.color}
                  accent={fw.accent}
                  size={fw.size}
                  delay={fw.delay}
                />
              </div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.grandFinale.eyebrow}
            title={birthdayConfig.grandFinale.title}
            subtitle={birthdayConfig.grandFinale.subtitle}
            headingId="surprise-heading"
          />
        </motion.div>

        {/* Interactive Birthday Cake Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="scrapbook-shadow stationery-border relative w-full max-w-xl rounded-t-[10rem] rounded-b-[2rem] border border-[#E9A9BC]/70 bg-[#FFF9F5]/96 px-6 pt-12 pb-9 sm:px-10"
        >
          <RibbonBow className="absolute -top-5 left-1/2 h-9 w-12 -translate-x-1/2" color="#E9A9BC" />
          <SparkleDoodle className="absolute top-12 right-8 h-5 w-5 opacity-75" />
          <SparkleDoodle className="absolute top-12 left-8 h-5 w-5 opacity-75" />

          {/* Warm flickering candle aura */}
          {!allOut && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 left-1/2 h-24 w-56 -translate-x-1/2 rounded-full bg-[#FDE4B4]/45 blur-2xl"
            />
          )}

          {/* Realistic Patisserie Birthday Cake SVG */}
          <div className="relative mx-auto mb-5 w-full max-w-[330px] select-none">
            <svg
              viewBox="0 0 320 278"
              className="w-full overflow-visible drop-shadow-[0_14px_24px_rgba(121,92,89,0.16)]"
              role="img"
              aria-label={
                allOut
                  ? 'Birthday cake with candles blown out'
                  : 'Realistic layered birthday cake with 5 glowing candles'
              }
            >
              <defs>
                {/* 3D Cylindrical Tier Shading */}
                <linearGradient id="cake-bottom-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FCE7EE" />
                  <stop offset="28%" stopColor="#F9D5E1" />
                  <stop offset="72%" stopColor="#F3BFCF" />
                  <stop offset="100%" stopColor="#E49EB4" />
                </linearGradient>
                <linearGradient id="cake-top-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFF7F4" />
                  <stop offset="32%" stopColor="#FBECEF" />
                  <stop offset="76%" stopColor="#F3DCE4" />
                  <stop offset="100%" stopColor="#E8C2CE" />
                </linearGradient>
                <linearGradient id="cream-drip-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="65%" stopColor="#FFF6F2" />
                  <stop offset="100%" stopColor="#F4E2DC" />
                </linearGradient>
                <linearGradient id="stand-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FDF8F5" />
                  <stop offset="50%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EADAD6" />
                </linearGradient>
                <radialGradient id="strawberry-grad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#F26C82" />
                  <stop offset="55%" stopColor="#C93B52" />
                  <stop offset="100%" stopColor="#8E1F34" />
                </radialGradient>
                <radialGradient id="candle-glow-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {!allOut && (
                <ellipse
                  cx="160"
                  cy="54"
                  rx="96"
                  ry="32"
                  fill="url(#candle-glow-grad)"
                />
              )}

              {/* Pedestal Porcelain Cake Stand */}
              <ellipse cx="160" cy="256" rx="108" ry="12" fill="#D9C5C1" fillOpacity="0.55" />
              <path
                d="M138 222 C142 238, 132 246, 114 252 L206 252 C188 246, 178 238, 182 222 Z"
                fill="url(#stand-grad)"
                stroke="#DFC8C4"
                strokeWidth="1.5"
              />
              <ellipse cx="160" cy="220" rx="124" ry="16" fill="#EAD8D4" />
              <ellipse cx="160" cy="217" rx="124" ry="15" fill="url(#stand-grad)" stroke="#E3CBC7" strokeWidth="1.5" />
              <ellipse cx="160" cy="217" rx="106" ry="10" fill="none" stroke="#F8D7E3" strokeWidth="1.2" />

              {/* Bottom Tier Cast Shadow */}
              <ellipse cx="160" cy="214" rx="98" ry="10" fill="#B94763" fillOpacity="0.16" />

              {/* Bottom Cake Tier (3D rounded cylinder) */}
              <path
                d="M66 150 L66 204 C66 213, 254 213, 254 204 L254 150 Z"
                fill="url(#cake-bottom-grad)"
                stroke="#E29DB2"
                strokeWidth="1.5"
              />
              <ellipse cx="160" cy="150" rx="94" ry="12" fill="#FBE5EC" stroke="#E9A9BC" strokeWidth="1.2" />

              {/* Satin Ribbon Band around Bottom Tier */}
              <path
                d="M66 191 C66 199, 254 199, 254 191 L254 199 C254 207, 66 207, 66 199 Z"
                fill="#C94E6D"
                fillOpacity="0.88"
              />
              {/* Tiny Satin Bow on Front */}
              <g transform="translate(160 198)">
                <path d="M-2 0 C-12 -8, -18 -2, -14 5 C-10 9, -4 5, -2 2 Z" fill="#B94763" />
                <path d="M2 0 C12 -8, 18 -2, 14 5 C10 9, 4 5, 2 2 Z" fill="#B94763" />
                <circle cx="0" cy="1" r="3.5" fill="#E9A9BC" />
              </g>

              {/* Glossy Cream Drips on Bottom Tier */}
              <path
                d="M66 151 Q76 172 86 158 Q96 178 108 160 Q118 170 128 159 Q140 182 152 162 Q164 176 176 160 Q188 180 200 160 Q212 174 224 159 Q236 170 254 153 L254 148 C254 141, 66 141, 66 148 Z"
                fill="url(#cream-drip-grad)"
                stroke="#EDD7D1"
                strokeWidth="1"
              />

              {/* Top Tier Cast Shadow */}
              <ellipse cx="160" cy="147" rx="74" ry="8" fill="#B94763" fillOpacity="0.16" />

              {/* Top Cake Tier (3D rounded cylinder) */}
              <path
                d="M88 94 L88 140 C88 147, 232 147, 232 140 L232 94 Z"
                fill="url(#cake-top-grad)"
                stroke="#DFB8C4"
                strokeWidth="1.5"
              />
              <ellipse cx="160" cy="94" rx="72" ry="11" fill="#FFFDFB" stroke="#E9C7D1" strokeWidth="1.2" />

              {/* Glossy Cream Drips on Top Tier */}
              <path
                d="M88 96 Q97 115 106 103 Q116 122 126 106 Q137 118 148 105 Q160 124 172 106 Q184 119 196 105 Q208 120 218 104 Q226 112 232 97 L232 93 C232 87, 88 87, 88 93 Z"
                fill="url(#cream-drip-grad)"
                stroke="#EDE0DC"
                strokeWidth="1"
              />

              {/* Piped Whipped Cream Rosettes Along Base & Top Edge */}
              {[78, 98, 118, 140, 160, 180, 202, 222, 242].map((cx) => (
                <g key={`base-ros-${cx}`} transform={`translate(${cx} 207)`}>
                  <circle cx="0" cy="0" r="6" fill="#FFF9F5" stroke="#EAD4CE" strokeWidth="0.8" />
                  <circle cx="-1.5" cy="-1.5" r="2.5" fill="#FFFFFF" />
                </g>
              ))}
              {[98, 118, 140, 160, 180, 202, 222].map((cx) => (
                <g key={`top-ros-${cx}`} transform={`translate(${cx} 92)`}>
                  <circle cx="0" cy="0" r="5" fill="#FFF9F5" stroke="#EAD4CE" strokeWidth="0.8" />
                  <circle cx="-1" cy="-1.5" r="2" fill="#FFFFFF" />
                </g>
              ))}

              {/* Realistic Glazed Strawberries on Top & Tier Rim */}
              {[
                { x: 108, y: 85, s: 0.95 },
                { x: 160, y: 83, s: 1.05 },
                { x: 212, y: 85, s: 0.95 },
                { x: 86, y: 141, s: 0.85 },
                { x: 234, y: 141, s: 0.85 },
              ].map((berry, bIdx) => (
                <g key={bIdx} transform={`translate(${berry.x} ${berry.y}) scale(${berry.s})`}>
                  <path
                    d="M0 10 C-7 9, -9 -1, -5 -6 C-2 -9, 2 -9, 5 -6 C9 -1, 7 9, 0 10 Z"
                    fill="url(#strawberry-grad)"
                  />
                  {/* Berry highlights & seeds */}
                  <ellipse cx="-2.5" cy="-2" rx="1.6" ry="3" fill="#FFA8B8" fillOpacity="0.45" />
                  <circle cx="-2" cy="2" r="0.65" fill="#FDE4A3" />
                  <circle cx="2" cy="1" r="0.65" fill="#FDE4A3" />
                  <circle cx="0" cy="5" r="0.65" fill="#FDE4A3" />
                  {/* Fresh green calyx leaves */}
                  <path d="M-5 -6 Q0 -10 5 -6 Q0 -4 -5 -6 Z" fill="#6F9A66" />
                </g>
              ))}

              {/* Delicate Gold & Rose Pearl Dragees */}
              {[
                { x: 130, y: 132, c: '#E7B978' },
                { x: 160, y: 136, c: '#E9A9BC' },
                { x: 190, y: 132, c: '#E7B978' },
                { x: 102, y: 178, c: '#FFF9F5' },
                { x: 136, y: 182, c: '#E7B978' },
                { x: 184, y: 182, c: '#E7B978' },
                { x: 218, y: 178, c: '#FFF9F5' },
              ].map((pearl, pIdx) => (
                <circle
                  key={pIdx}
                  cx={pearl.x}
                  cy={pearl.y}
                  r="2.4"
                  fill={pearl.c}
                  stroke="#B94763"
                  strokeOpacity="0.2"
                  strokeWidth="0.6"
                />
              ))}

              {/* 5 Slender Realistic Candles */}
              {CANDLE_POSITIONS.map((x, idx) => {
                const isLit = candlesLit[idx];
                const candleBodies = ['#F9D5E1', '#E8DDF4', '#FCE6B2', '#F9D5E1', '#E8DDF4'];
                const candleStripes = ['#E9A9BC', '#CBB8E6', '#E5B97C', '#E9A9BC', '#CBB8E6'];
                return (
                  <g
                    key={x}
                    onClick={() => toggleSingleCandle(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleSingleCandle(idx);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={isLit ? `Blow out candle ${idx + 1}` : `Relight candle ${idx + 1}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Subtle base cream collar */}
                    <ellipse cx={x} cy="90" rx="6" ry="2.2" fill="#FFF9F5" />
                    {/* Candle wax cylinder */}
                    <rect
                      x={x - 4.2}
                      y="52"
                      width="8.4"
                      height="38"
                      rx="3"
                      fill={candleBodies[idx]}
                      stroke="#FFFFFF"
                      strokeWidth="0.9"
                    />
                    {/* Subtle spiral stripe */}
                    <path
                      d={`M${x - 3.5} 62 L${x + 3.5} 58 M${x - 3.5} 74 L${x + 3.5} 70 M${x - 3.5} 84 L${x + 3.5} 80`}
                      stroke={candleStripes[idx]}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                    {/* Wax rim highlight */}
                    <rect x={x - 2.6} y="53" width="1.6" height="35" rx="0.8" fill="#FFFFFF" opacity="0.55" />

                    {/* Wick */}
                    <line
                      x1={x}
                      y1="46"
                      x2={x}
                      y2="52"
                      stroke="#4C3634"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    {isLit ? (
                      <g className="animate-candle-flame" style={{ transformOrigin: `${x}px 47px` }}>
                        <circle cx={x} cy="39" r="10" fill="#FFE699" fillOpacity="0.35" />
                        <path
                          d={`M${x} 24 C${x + 6} 33, ${x + 6} 44, ${x} 47 C${x - 6} 44, ${x - 6} 33, ${x} 24 Z`}
                          fill="#F59E35"
                        />
                        <path
                          d={`M${x} 30 C${x + 3.8} 37, ${x + 3.8} 44, ${x} 46.5 C${x - 3.8} 44, ${x - 3.8} 37, ${x} 30 Z`}
                          fill="#FFF3B0"
                        />
                        <ellipse cx={x} cy="43.5" rx="1.6" ry="2.2" fill="#70A1FF" fillOpacity="0.65" />
                      </g>
                    ) : (
                      <motion.path
                        initial={{ opacity: 0.8, y: 0 }}
                        animate={{ opacity: 0, y: -22 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        d={`M${x} 45 Q${x - 4} 37 ${x + 2} 30 Q${x + 5} 24 ${x} 18`}
                        stroke="#795C59"
                        strokeOpacity="0.55"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="font-ui mb-5 text-xs text-[#795C59]">
            {allOut
              ? 'All 5 candles blown out!'
              : 'Tap every candle to blow it out'}
          </p>

          {allOut && (
            <motion.button
              type="button"
              onClick={handleRelight}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="font-ui inline-flex items-center gap-2 rounded-full border border-[#E9A9BC] bg-[#FCE8EF] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#B94763] transition-colors hover:bg-[#F8D7E3]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{birthdayConfig.grandFinale.relightButton}</span>
            </motion.button>
          )}

          {/* Post-blowout Emotional Greeting */}
          <AnimatePresence>
            {wishMade && (
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 rounded-2xl border border-[#E9A9BC]/70 bg-gradient-to-b from-[#FCE8EF]/75 to-[#FFF9F5] px-6 py-7"
              >
                <div className="mb-2 inline-flex items-center gap-1.5 text-[#B94763]">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-ui text-xs font-semibold tracking-wider uppercase">
                    {birthdayConfig.grandFinale.postBlowoutHeading}
                  </span>
                </div>
                <p className="font-hand text-2xl leading-relaxed text-[#4C3634] sm:text-3xl">
                  “{birthdayConfig.grandFinale.finalGreeting}”
                </p>

                {/* Uploaded Birthday Song Control */}
                <div className="mt-5 flex flex-col items-center justify-center gap-2">
                  {songPlaying ? (
                    <button
                      type="button"
                      onClick={stopBirthdaySong}
                      className="font-ui inline-flex items-center gap-2 rounded-full border border-[#E9A9BC] bg-[#FFF9F5] px-4 py-1.5 text-xs font-semibold text-[#B94763] shadow-xs transition-colors hover:bg-[#FCE8EF]"
                    >
                      <Music className="h-3.5 w-3.5 animate-pulse" />
                      <span>Playing Birthday Song ♡</span>
                      <VolumeX className="ml-1 h-3.5 w-3.5 opacity-75" />
                    </button>
                  ) : songMissing ? (
                    <p className="font-ui rounded-full border border-dashed border-[#E9A9BC] bg-[#FFF9F5]/90 px-4 py-1.5 text-[11px] text-[#795C59]">
                      Upload your voiced Happy Birthday song at{' '}
                      <code className="font-semibold text-[#B94763]">
                        public/assets/audio/happy-birthday.mp3
                      </code>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={startBirthdaySong}
                      className="font-ui inline-flex items-center gap-2 rounded-full border border-[#E9A9BC] bg-[#FFF9F5] px-4 py-1.5 text-xs font-semibold text-[#B94763] shadow-xs transition-colors hover:bg-[#FCE8EF]"
                    >
                      <Music className="h-3.5 w-3.5" />
                      <span>Replay Birthday Song ♡</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
