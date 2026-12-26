import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KeyRound, Lock, Sparkles, Unlock } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { EditorialDividerHeading, FloralSprig, RibbonBow, WashiTape } from './ScrapbookMotifs';
import { ScrapbookPhoto } from './ScrapbookPhoto';
import { UniquePageTulips } from './TulipMotifs';

export const Experience9SecretRoom: React.FC = () => {
  const [guess, setGuess] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedGuess = guess.trim().toLowerCase();
    const expected = birthdayConfig.secretRoom.passcode.trim().toLowerCase();

    if (!cleanedGuess) {
      setErrorMsg('Type the secret word first ♡');
      setShakeKey((k) => k + 1);
      return;
    }

    if (cleanedGuess === expected) {
      setErrorMsg('');
      setIsUnlocked(true);
    } else {
      setErrorMsg('Not quite that one, cutie — try checking the hint below ♡');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <section
      id="secret-room-stage"
      className="relative overflow-hidden bg-[#E8DDF4]/35 px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="secret-heading"
    >
      {/* Midnight Plum & Berry-Violet twilight tulips */}
      <UniquePageTulips
        theme="secret"
        className="pointer-events-none absolute top-6 left-2 w-24 opacity-85 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="secret"
        flip
        className="pointer-events-none absolute right-2 bottom-6 w-24 opacity-85 sm:right-10 sm:w-32"
      />
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.secretRoom.eyebrow}
            title={birthdayConfig.secretRoom.title}
            subtitle={birthdayConfig.secretRoom.subtitle}
            headingId="secret-heading"
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            /* Locked Diary Cover */
            <motion.div
              key="locked-diary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, rotateY: -14 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="scrapbook-shadow stationery-border relative mx-auto max-w-lg rounded-[2rem] border-2 border-[#CBB8E6]/85 bg-gradient-to-b from-[#FFF9F5] via-[#F9F5FD] to-[#EFE8FA] p-7 text-center sm:p-10"
            >
              <RibbonBow className="absolute -top-5 left-1/2 h-9 w-12 -translate-x-1/2" color="#C4A6E2" />
              <FloralSprig className="pointer-events-none absolute -top-2 -left-2 w-20 opacity-50" />

              {/* Diary spine visual */}
              <div
                aria-hidden="true"
                className="absolute inset-y-4 left-3 w-2 rounded-full bg-gradient-to-b from-[#E8DDF4] via-[#D3C0EB] to-[#E8DDF4]"
              />

              <motion.div
                key={shakeKey}
                animate={shakeKey > 0 ? { x: [-8, 8, -6, 6, 0] } : {}}
                transition={{ duration: 0.35 }}
                className="relative z-10 pl-3"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E9A9BC] bg-[#FCE8EF] text-[#B94763] shadow-sm">
                  <Lock className="h-7 w-7" />
                </div>

                <h3 className="font-display mb-1 text-2xl font-semibold text-[#4C3634]">
                  Locked Secret Diary
                </h3>
                <p className="font-hand mb-6 text-xl text-[#795C59]">
                  Enter our secret word to unlock this page
                </p>

                <form onSubmit={handleUnlock} className="space-y-3.5">
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#B94763]" />
                    <input
                      type="text"
                      value={guess}
                      onChange={(e) => {
                        setGuess(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Type the secret word..."
                      aria-label="Secret diary passcode"
                      className="font-ui w-full rounded-full border border-[#E9A9BC] bg-[#FFFDFB] py-3 pr-5 pl-11 text-sm text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="font-ui text-xs font-semibold text-[#B94763]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="font-ui inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B94763] px-6 py-3 text-sm font-semibold text-[#FFF9F5] shadow-md transition-colors hover:bg-[#9D3751]"
                  >
                    <Unlock className="h-4 w-4" />
                    Unlock Secret Page ♡
                  </button>
                </form>

                <p className="font-ui mt-4 text-[11px] leading-relaxed text-[#795C59]">
                  {birthdayConfig.secretRoom.hint}
                </p>
              </motion.div>
            </motion.div>
          ) : (
            /* Unlocked Secret Room Content */
            <motion.div
              key="unlocked-diary"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="scrapbook-shadow relative mx-auto max-w-2xl rounded-3xl border border-[#E9A9BC]/70 bg-[#FFF9F5] p-6 sm:p-10"
            >
              <WashiTape variant="lavender" className="absolute -top-3 left-8 -rotate-2" />
              <WashiTape variant="blush" className="absolute -top-3 right-8 rotate-2" />

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#F8D7E3] pb-3">
                <span className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#FCE8EF] px-3 py-1 text-xs font-semibold text-[#B94763]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {birthdayConfig.secretRoom.unlockedHeading}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsUnlocked(false);
                    setGuess('');
                  }}
                  className="font-ui text-xs font-semibold text-[#795C59] underline decoration-dotted underline-offset-4 hover:text-[#B94763]"
                >
                  Lock Diary Again
                </button>
              </div>

              <div className="grid gap-6 md:grid-cols-2 md:items-center">
                {/* Special Polaroid Photograph */}
                <div className="polaroid-shadow -rotate-2 rounded-sm border border-[#E9A9BC]/40 bg-[#FFFDFB] p-3 pb-5">
                  <ScrapbookPhoto
                    src={birthdayConfig.secretRoom.specialPhoto}
                    alt={birthdayConfig.secretRoom.specialPhotoCaption}
                    placeholderTheme={birthdayConfig.secretRoom.specialPhotoTheme}
                    aspectClass="aspect-[4/4.2]"
                    objectPosition="50% 48%"
                  />
                  <p className="font-hand mt-2.5 text-center text-xl text-[#4C3634]">
                    {birthdayConfig.secretRoom.specialPhotoCaption}
                  </p>
                </div>

                {/* Secret Message & Final Surprise */}
                <div className="space-y-4">
                  <p className="font-hand text-2xl leading-relaxed text-[#4C3634]">
                    {birthdayConfig.secretRoom.secretMessage}
                  </p>

                  {birthdayConfig.secretRoom.finalSurpriseNote && (
                    <div className="rounded-2xl border border-dashed border-[#B94763]/45 bg-[#FCE8EF]/60 p-4">
                      <p className="font-ui mb-1 text-[11px] font-bold tracking-wider text-[#B94763] uppercase">
                        Secret Surprise Note
                      </p>
                      <p className="font-body text-sm leading-relaxed text-[#4C3634]">
                        {birthdayConfig.secretRoom.finalSurpriseNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
