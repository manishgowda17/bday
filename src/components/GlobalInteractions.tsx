import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Sparkles, X } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';

/** Top ribbon scroll progress bar */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 right-0 left-0 z-50 h-1 bg-gradient-to-r from-[#F8D7E3] via-[#E9A9BC] to-[#B94763]"
    />
  );
};

interface CursorHeart {
  id: number;
  x: number;
  y: number;
  size: number;
}

/** Subtle pastel heart trail for desktop pointers */
export const DesktopHeartCursor: React.FC<{ disabled?: boolean }> = ({ disabled = false }) => {
  const [hearts, setHearts] = useState<CursorHeart[]>([]);
  const lastEmitRef = useRef(0);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (disabled) {
      setHearts([]);
      return;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastEmitRef.current < 85) return;
      lastEmitRef.current = now;

      const id = nextIdRef.current++;
      const size = 10 + (id % 5);
      setHearts((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY, size }]);

      window.setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 650);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [disabled]);

  if (disabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            initial={{ opacity: 0.75, scale: 0.7, x: h.x - h.size / 2, y: h.y - h.size / 2 }}
            animate={{ opacity: 0, scale: 1.25, y: h.y - 26 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute top-0 left-0"
          >
            <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill="#E9A9BC">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};

/** Virtual Hug floating interaction */
export const VirtualHugButton: React.FC = () => {
  const [hugOpen, setHugOpen] = useState(false);
  const [hugCount, setHugCount] = useState(0);

  const messages = birthdayConfig.virtualHug.messages;
  const activeMessage = messages[hugCount % messages.length];

  const handleHug = () => {
    setHugCount((c) => c + 1);
    setHugOpen(true);
  };

  return (
    <>
      <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
        <motion.button
          type="button"
          onClick={handleHug}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="scrapbook-shadow inline-flex items-center gap-2 rounded-full border border-[#E9A9BC]/70 bg-[#FFF9F5]/95 px-4 py-2.5 text-xs font-semibold text-[#B94763] backdrop-blur-md transition-colors hover:bg-[#FCE8EF]"
          aria-label="Send a virtual hug"
        >
          <Heart className="h-4 w-4 fill-[#E9A9BC] text-[#B94763]" />
          <span className="font-ui">{birthdayConfig.virtualHug.buttonLabel}</span>
          {hugCount > 0 && (
            <span className="font-ui rounded-full bg-[#FCE8EF] px-2 py-0.5 text-[10px] font-bold text-[#B94763]">
              {hugCount}
            </span>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {hugOpen && (
          <motion.div
            key="hug-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setHugOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#332224]/45 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Virtual Hug"
          >
            <motion.div
              initial={{ scale: 0.86, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="scrapbook-shadow relative max-w-sm rounded-3xl border border-[#E9A9BC] bg-[#FFF9F5] p-7 text-center"
            >
              <button
                type="button"
                onClick={() => setHugOpen(false)}
                aria-label="Close virtual hug"
                className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FCE8EF] text-[#795C59] hover:text-[#B94763]"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE8EF]"
              >
                <Heart className="h-7 w-7 fill-[#B94763] text-[#B94763]" />
              </motion.div>

              <span className="font-ui mb-1 inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider text-[#B94763] uppercase">
                <Sparkles className="h-3 w-3" /> Virtual Hug Delivered
              </span>
              <p className="font-hand mt-1 text-2xl leading-snug text-[#4C3634]">
                {activeMessage}
              </p>

              <button
                type="button"
                onClick={handleHug}
                className="font-ui mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#B94763] px-5 py-2 text-xs font-semibold text-[#FFF9F5] hover:bg-[#9D3751]"
              >
                One More Hug ♡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
