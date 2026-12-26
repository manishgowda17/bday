import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export interface CrackerBurstConfig {
  top: string;
  left?: string;
  right?: string;
  color: string;
  accent: string;
  delay: number;
  size: number;
}

export const CrackerBurst: React.FC<{
  color: string;
  accent: string;
  size: number;
  delay: number;
  repeat?: boolean;
}> = ({ color, accent, size, delay, repeat = true }) => {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      initial={{ scale: 0.15, opacity: 0 }}
      animate={{
        scale: [0.15, 1.15, 1.38],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 1.65,
        delay,
        repeat: repeat ? Infinity : 0,
        repeatDelay: 2.2,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <circle cx="60" cy="60" r="6" fill={accent} />
      <circle cx="60" cy="60" r="14" stroke={color} strokeWidth="2" strokeDasharray="3 4" />
      {rays.map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <line
            x1="60"
            y1="40"
            x2="60"
            y2={idx % 2 === 0 ? '10' : '18'}
            stroke={idx % 2 === 0 ? color : accent}
            strokeWidth={idx % 2 === 0 ? '2.6' : '2'}
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy={idx % 2 === 0 ? 7 : 15}
            r={idx % 2 === 0 ? 3.2 : 2.3}
            fill={idx % 2 === 0 ? accent : color}
          />
        </g>
      ))}
    </motion.svg>
  );
};

/**
 * Fires celebratory cracker cannons & aerial bursts.
 * - 'welcome': crisp one-time celebration right after opening the secret envelope
 * - 'finale': grand multi-wave crackers show when all 5 birthday candles are blown out
 */
export function launchCrackerShow(
  mode: 'welcome' | 'finale',
  scheduleBurst: (fn: () => void, delayMs: number) => void
): void {
  const colors = ['#F8D7E3', '#B94763', '#E8DDF4', '#FFF9F5', '#E9A9BC', '#F4C15D'];

  // Dual corner party poppers + center fountain
  confetti({
    particleCount: mode === 'finale' ? 110 : 85,
    spread: 95,
    startVelocity: 44,
    origin: { x: 0.5, y: 0.58 },
    colors,
    disableForReducedMotion: true,
  });
  confetti({
    particleCount: mode === 'finale' ? 70 : 60,
    angle: 60,
    spread: 58,
    startVelocity: 54,
    origin: { x: 0.06, y: 0.85 },
    colors,
    disableForReducedMotion: true,
  });
  confetti({
    particleCount: mode === 'finale' ? 70 : 60,
    angle: 120,
    spread: 58,
    startVelocity: 54,
    origin: { x: 0.94, y: 0.85 },
    colors,
    disableForReducedMotion: true,
  });

  const aerialCrackers =
    mode === 'welcome'
      ? [
          { x: 0.2, y: 0.28, delay: 220, count: 55 },
          { x: 0.8, y: 0.26, delay: 440, count: 55 },
          { x: 0.5, y: 0.2, delay: 700, count: 65 },
          { x: 0.34, y: 0.38, delay: 980, count: 48 },
          { x: 0.68, y: 0.36, delay: 1220, count: 48 },
        ]
      : [
          { x: 0.2, y: 0.3, delay: 220, count: 60 },
          { x: 0.8, y: 0.26, delay: 460, count: 60 },
          { x: 0.5, y: 0.2, delay: 740, count: 75 },
          { x: 0.32, y: 0.4, delay: 1050, count: 55 },
          { x: 0.7, y: 0.38, delay: 1360, count: 55 },
          { x: 0.16, y: 0.22, delay: 1680, count: 65 },
          { x: 0.84, y: 0.22, delay: 1980, count: 65 },
          { x: 0.5, y: 0.32, delay: 2350, count: 80 },
        ];

  aerialCrackers.forEach((burst) => {
    scheduleBurst(() => {
      confetti({
        particleCount: burst.count,
        startVelocity: 38,
        spread: 360,
        ticks: 80,
        scalar: 1,
        shapes: ['star', 'circle'],
        origin: { x: burst.x, y: burst.y },
        colors,
        disableForReducedMotion: true,
      });
    }, burst.delay);
  });

  if (mode === 'finale') {
    scheduleBurst(() => {
      confetti({
        particleCount: 55,
        angle: 55,
        spread: 55,
        startVelocity: 50,
        origin: { x: 0.1, y: 0.8 },
        colors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 55,
        angle: 125,
        spread: 55,
        startVelocity: 50,
        origin: { x: 0.9, y: 0.8 },
        colors,
        disableForReducedMotion: true,
      });
    }, 1500);

    scheduleBurst(() => {
      confetti({
        particleCount: 65,
        spread: 110,
        startVelocity: 28,
        shapes: ['star'],
        origin: { x: 0.5, y: 0.25 },
        colors: ['#F4C15D', '#F8D7E3', '#B94763', '#FFF9F5'],
        disableForReducedMotion: true,
      });
    }, 2700);
  }
}
