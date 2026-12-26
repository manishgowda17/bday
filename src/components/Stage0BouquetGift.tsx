import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { FloralSprig, WashiTape } from './ScrapbookMotifs';
import { GrandTulipBouquet, UniquePageTulips } from './TulipMotifs';

interface Stage0BouquetGiftProps {
  onAccept: () => void;
  reducedMotion?: boolean;
}

/**
 * Unique post-password moment: presents the big multi-colour tulip bouquet
 * directly to her before the secret envelope opens.
 */
export const Stage0BouquetGift: React.FC<Stage0BouquetGiftProps> = ({
  onAccept,
  reducedMotion = false,
}) => {
  const [isAccepting, setIsAccepting] = useState(false);

  const fireTulipSparkles = () => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    confetti({
      particleCount: 55,
      spread: 80,
      startVelocity: 32,
      origin: { x: 0.5, y: 0.52 },
      colors: ['#F8D7E3', '#B94763', '#C9B2E6', '#FBE08E', '#FFF9F5'],
      disableForReducedMotion: true,
    });
  };

  const handleAccept = () => {
    if (isAccepting) return;
    setIsAccepting(true);
    fireTulipSparkles();
    window.setTimeout(() => {
      onAccept();
    }, 520);
  };

  return (
    <motion.section
      key="bouquet-gift-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16, scale: 1.03 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="paper-texture relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-12"
      aria-label="A Bouquet of Tulips For You"
    >
      <FloralSprig className="pointer-events-none absolute top-4 left-2 w-24 opacity-60 sm:top-8 sm:left-8 sm:w-32" />
      <FloralSprig
        flip
        className="pointer-events-none absolute right-2 bottom-4 w-24 opacity-60 sm:right-8 sm:bottom-8 sm:w-32"
      />
      <UniquePageTulips
        theme="memories"
        className="pointer-events-none absolute bottom-4 left-2 w-24 opacity-80 sm:bottom-8 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="story"
        flip
        className="pointer-events-none absolute top-6 right-2 w-24 opacity-80 sm:top-10 sm:right-10 sm:w-32"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#F8D7E3]/75 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center"
      >
        <span className="font-ui mb-3 inline-flex items-center gap-2 rounded-full border border-[#E9A9BC]/70 bg-[#FFF9F5]/90 px-4 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#B94763] uppercase shadow-xs">
          <Sparkles className="h-3.5 w-3.5" />
          First things first, just for you
        </span>

        <h1 className="font-display mb-2 text-3xl font-semibold text-[#4C3634] sm:text-5xl">
          I brought these tulips for you, {birthdayConfig.recipientName} ♡
        </h1>

        <p className="font-hand mb-7 max-w-md text-2xl leading-snug text-[#795C59] sm:text-3xl">
          Every colour tucked inside is a little reminder of how brightly you fill my world,{' '}
          {birthdayConfig.recipientNickname}.
        </p>

        {/* Rising Arched Bouquet Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={
            isAccepting
              ? { y: -12, scale: 1.05 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="scrapbook-shadow stationery-border relative mb-8 w-full max-w-xs rounded-t-[13rem] rounded-b-[2rem] border border-[#E9A9BC]/65 bg-gradient-to-b from-[#FFF9F5]/95 to-[#FCE8EF]/70 px-4 pt-8 pb-4 sm:max-w-sm"
        >
          <WashiTape variant="cream" className="absolute top-5 left-4 -rotate-12" />
          <WashiTape variant="blush" className="absolute top-5 right-4 rotate-12" />
          <GrandTulipBouquet
            recipientName={birthdayConfig.recipientName}
            onShake={fireTulipSparkles}
          />
        </motion.div>

        <motion.button
          type="button"
          onClick={handleAccept}
          disabled={isAccepting}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="font-ui inline-flex items-center gap-2.5 rounded-full bg-[#B94763] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#FFF9F5] shadow-[0_12px_28px_-6px_rgba(185,71,99,0.5)] transition-colors hover:bg-[#9D3751] disabled:opacity-75 sm:text-base"
        >
          <Heart className="h-4 w-4 fill-current" />
          <span>
            {isAccepting
              ? 'Opening your secret envelope...'
              : 'Take the Tulips & Continue ♡'}
          </span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
};
