import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';
import { FloralSprig, PostageStamp, RibbonBow, SparkleDoodle, WaxSeal } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

interface Stage1WelcomeProps {
  onBeforeOpen?: () => void;
  onOpen: () => void;
}

export const Stage1Welcome: React.FC<Stage1WelcomeProps> = ({ onBeforeOpen, onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onBeforeOpen?.();
    window.setTimeout(() => {
      onOpen();
    }, 1050);
  };

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="paper-texture relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-12"
      aria-label="Secret Birthday Envelope"
    >
      {/* Corner botanical & Rose-Pink Tulip framing */}
      <FloralSprig className="pointer-events-none absolute top-4 left-2 w-24 opacity-65 sm:top-8 sm:left-8 sm:w-32" />
      <UniquePageTulips
        theme="welcome"
        className="pointer-events-none absolute bottom-4 left-2 w-24 opacity-85 sm:bottom-8 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="welcome"
        flip
        className="pointer-events-none absolute top-6 right-2 w-24 opacity-80 sm:top-10 sm:right-10 sm:w-32"
      />
      <FloralSprig
        flip
        className="pointer-events-none absolute right-2 bottom-4 w-24 opacity-65 sm:right-8 sm:bottom-8 sm:w-32"
      />

      {/* Soft ambient blush halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F9E4E8]/70 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative z-10 flex max-w-lg flex-col items-center text-center"
      >
        <span className="font-ui mb-3 inline-flex items-center gap-2 rounded-full border border-[#E9A9BC]/60 bg-[#FFF9F5]/90 px-4 py-1 text-xs font-medium tracking-[0.18em] text-[#795C59] uppercase shadow-xs">
          <SparkleDoodle className="h-3.5 w-3.5" />
          {birthdayConfig.secretEntrance.eyebrow}
        </span>

        <h1 className="font-display mb-2 text-4xl font-semibold tracking-tight text-[#4C3634] sm:text-5xl">
          {birthdayConfig.secretEntrance.line1}
        </h1>

        <p className="font-hand mb-8 text-2xl text-[#B94763] sm:text-3xl">
          {birthdayConfig.secretEntrance.line2}
        </p>

        {/* Interactive Envelope */}
        <motion.div
          animate={isOpening ? { y: -8, scale: 1.03 } : { y: [0, -6, 0] }}
          transition={
            isOpening
              ? { duration: 0.45 }
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative mb-8 cursor-pointer select-none"
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Tap to open your birthday envelope"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          {/* Decorative bow perched on top */}
          <motion.div
            animate={isOpening ? { y: -18, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute -top-6 left-1/2 z-30 -translate-x-1/2"
          >
            <RibbonBow className="h-11 w-14 drop-shadow-xs" color="#EFA5B6" />
          </motion.div>

          <div className="relative h-52 w-80 sm:h-60 sm:w-96" style={{ perspective: '1000px' }}>
            {/* Envelope Back */}
            <div className="scrapbook-shadow absolute inset-0 rounded-2xl border border-[#E7CFD3] bg-[#FBF1EA]" />

            {/* Rising Inner Card */}
            <motion.div
              initial={{ y: 12, opacity: 0.9 }}
              animate={
                isOpening
                  ? { y: -62, scale: 1.04, opacity: 1 }
                  : { y: 8, opacity: 0.95 }
              }
              transition={{ duration: 0.75, delay: isOpening ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="stationery-border absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-xl border border-[#EED9DD] bg-[#FFFDFB] p-4 shadow-sm"
            >
              <span className="font-hand text-2xl text-[#B94763] sm:text-3xl">
                For {birthdayConfig.recipientName} ♡
              </span>
              <span className="font-ui mt-1 text-[11px] font-semibold tracking-[0.2em] text-[#795C59] uppercase">
                January 5, 2027
              </span>
            </motion.div>

            {/* Envelope Bottom/Side Pocket */}
            <div
              className="absolute inset-0 z-20 rounded-2xl"
              style={{
                background:
                  'linear-gradient(155deg, #FCE8EF 0%, #FFF9F5 52%, #F8D7E3 100%)',
                clipPath: 'polygon(0 28%, 50% 62%, 100% 28%, 100% 100%, 0 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.75)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 z-20 rounded-2xl border border-[#E9A9BC]/70"
              aria-hidden="true"
            />
            <PostageStamp
              label="JAN 05"
              sublabel="for you ♡"
              className="absolute right-4 bottom-3.5 z-25 rotate-6 scale-90"
            />

            {/* Satin Ribbon Band */}
            <motion.div
              animate={isOpening ? { opacity: 0, scaleX: 1.15 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-3 -translate-y-1/2 bg-gradient-to-r from-[#F0BAC7]/70 via-[#E79AAE]/90 to-[#F0BAC7]/70"
            />

            {/* Envelope Top Flap */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: -175 } : { rotateX: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-x-0 top-0 z-30 h-32 sm:h-36"
            >
              <div
                className="h-full w-full rounded-t-2xl border-t border-[#E6C5CB]"
                style={{
                  background: 'linear-gradient(180deg, #FDF4F6 0%, #F6DFE4 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
                  filter: 'drop-shadow(0 4px 6px rgba(96, 56, 63, 0.08))',
                }}
              />
            </motion.div>

            {/* Heart Wax Seal */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.75, opacity: 0, y: -12 }
                  : { scale: [1, 1.05, 1], opacity: 1, y: 0 }
              }
              transition={
                isOpening
                  ? { duration: 0.35 }
                  : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute top-[52%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
            >
              <WaxSeal monogram={birthdayConfig.sealMonogram} size="lg" />
            </motion.div>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="font-ui group relative inline-flex items-center gap-2.5 rounded-full border border-[#D46B7E]/30 bg-gradient-to-r from-[#D55168] to-[#C93B52] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#FFF9F7] shadow-[0_10px_25px_-6px_rgba(201,59,82,0.45)] transition-all hover:shadow-[0_14px_30px_-6px_rgba(201,59,82,0.55)] disabled:opacity-75 sm:text-base"
        >
          <span>{isOpening ? 'Opening our little world...' : birthdayConfig.secretEntrance.buttonLabel}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
};
