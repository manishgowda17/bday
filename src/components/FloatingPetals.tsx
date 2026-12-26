import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Particle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  kind: 'heart' | 'petal' | 'sparkle';
  color: string;
}

const PARTICLES: Particle[] = [
  { id: 1, left: '7%', size: 15, duration: 14, delay: 0, drift: 22, kind: 'petal', color: '#F3C0CC' },
  { id: 2, left: '16%', size: 12, duration: 18, delay: 3, drift: -18, kind: 'heart', color: '#E893A6' },
  { id: 3, left: '28%', size: 11, duration: 16, delay: 6, drift: 15, kind: 'sparkle', color: '#DFC58B' },
  { id: 4, left: '43%', size: 14, duration: 19, delay: 1.5, drift: -20, kind: 'petal', color: '#DFD4F0' },
  { id: 5, left: '59%', size: 13, duration: 15, delay: 4.5, drift: 24, kind: 'heart', color: '#E893A6' },
  { id: 6, left: '73%', size: 16, duration: 17, delay: 2, drift: -16, kind: 'petal', color: '#F5C7D2' },
  { id: 7, left: '86%', size: 11, duration: 20, delay: 7, drift: 18, kind: 'sparkle', color: '#DFC58B' },
  { id: 8, left: '93%', size: 13, duration: 16, delay: 5, drift: -22, kind: 'heart', color: '#DFD4F0' },
];

export const FloatingPetals: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '105vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '-12vh',
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            opacity: [0, 0.65, 0.65, 0],
            rotate: [0, 35, -25, 45],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: p.left }}
          className="absolute"
        >
          {p.kind === 'heart' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.kind === 'petal' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 2C16.5 6 19 11 17 16C15.5 19.5 12 22 12 22C12 22 8.5 19.5 7 16C5 11 7.5 6 12 2Z" />
            </svg>
          )}
          {p.kind === 'sparkle' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};
