import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MailOpen, X } from 'lucide-react';
import { birthdayConfig, OpenWhenLetter } from '../data/birthdayConfig';
import { EditorialDividerHeading, FloralSprig, PostageStamp, RibbonBow, WaxSeal } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

export const Experience6OpenWhen: React.FC = () => {
  const letters = birthdayConfig.openWhen.letters;
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<Set<string>>(() => new Set());

  const handleOpenEnvelope = (letter: OpenWhenLetter) => {
    if (openingId) return;
    setOpeningId(letter.id);
    window.setTimeout(() => {
      setActiveLetter(letter);
      setOpeningId(null);
      setOpenedIds((prev) => {
        const next = new Set(prev);
        next.add(letter.id);
        return next;
      });
    }, 420);
  };

  useEffect(() => {
    if (!activeLetter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLetter(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLetter]);

  return (
    <section
      id="open-when-stage"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="open-when-heading"
    >
      {/* Warm Peach & Butter-Cream tulip trio */}
      <UniquePageTulips
        theme="openWhen"
        className="pointer-events-none absolute top-6 left-2 w-28 opacity-85 sm:left-8 sm:w-36"
      />
      <UniquePageTulips
        theme="openWhen"
        flip
        className="pointer-events-none absolute right-2 bottom-6 w-28 opacity-85 sm:right-8 sm:w-36"
      />
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.openWhen.eyebrow}
            title={birthdayConfig.openWhen.title}
            subtitle={birthdayConfig.openWhen.subtitle}
            headingId="open-when-heading"
          />
        </motion.div>

        {/* Interactive Envelope Collection */}
        <div className="flex flex-wrap items-stretch justify-center gap-7">
          {letters.map((letter, idx) => {
            const isOpening = openingId === letter.id;
            const wasOpened = openedIds.has(letter.id);
            const pocketGradients = [
              'linear-gradient(160deg, #FCE8EF 0%, #FFF9F5 55%, #F8D7E3 100%)',
              'linear-gradient(160deg, #F2EBF9 0%, #FFF9F5 55%, #E8DDF4 100%)',
              'linear-gradient(160deg, #FDF2EA 0%, #FFF9F5 55%, #F7DFD2 100%)',
              'linear-gradient(160deg, #FCE8EF 0%, #FFFDFB 55%, #F4CEDA 100%)',
              'linear-gradient(160deg, #F5EEF9 0%, #FFF9F5 55%, #FCE8EF 100%)',
            ];

            return (
              <motion.button
                key={letter.id}
                type="button"
                onClick={() => handleOpenEnvelope(letter)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                whileTap={{ scale: 0.97 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative flex w-full max-w-[300px] flex-col items-center text-center"
                aria-label={`${letter.prompt}. Click to open letter`}
              >
                <div className="relative h-48 w-full" style={{ perspective: '900px' }}>
                  {/* Envelope Back */}
                  <div className="scrapbook-shadow absolute inset-0 rounded-2xl border border-[#E9A9BC]/65 bg-[#FFF9F5]" />

                  {/* Inner stationery card peek */}
                  <motion.div
                    animate={isOpening ? { y: -30 } : { y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-x-4 top-3 bottom-4 z-10 flex items-center justify-center rounded-xl border border-[#F8D7E3] bg-[#FFFDFB] px-3 shadow-xs"
                  >
                    <span className="font-hand text-lg text-[#B94763]">
                      {letter.shortLabel}
                    </span>
                  </motion.div>

                  {/* Envelope Front Pocket */}
                  <div
                    className="absolute inset-0 z-20 rounded-2xl"
                    style={{
                      background: pocketGradients[idx % pocketGradients.length],
                      clipPath: 'polygon(0 25%, 50% 60%, 100% 25%, 100% 100%, 0 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl border border-[#E9A9BC]/60"
                  />
                  <PostageStamp
                    label="OPEN"
                    sublabel="♡"
                    className="absolute right-3 bottom-2.5 z-25 origin-bottom-right scale-75 rotate-6"
                  />

                  {/* Top Flap */}
                  <motion.div
                    animate={isOpening ? { rotateX: -165 } : { rotateX: 0 }}
                    transition={{ duration: 0.38 }}
                    style={{ transformOrigin: 'top center' }}
                    className="absolute inset-x-0 top-0 z-30 h-28"
                  >
                    <div
                      className="h-full w-full rounded-t-2xl"
                      style={{
                        background: 'linear-gradient(180deg, #FFF9F5 0%, #F8D7E3 100%)',
                        clipPath: 'polygon(0 0, 100% 0, 50% 95%)',
                      }}
                    />
                  </motion.div>

                  {/* Ribbon Bow + Wax Seal */}
                  <div className="absolute -top-4 left-1/2 z-40 -translate-x-1/2">
                    <RibbonBow className="h-8 w-11" color={letter.ribbonColor} />
                  </div>
                  <div className="absolute top-[52%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-110">
                    <WaxSeal monogram="♡" size="sm" />
                  </div>
                </div>

                {/* Envelope Prompt Label */}
                <div className="mt-3 px-2">
                  <h3 className="font-display text-xl font-semibold text-[#4C3634]">
                    {letter.prompt}
                  </h3>
                  <span className="font-ui mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#B94763]">
                    {wasOpened ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" /> Read again
                      </>
                    ) : (
                      <>
                        <Mail className="h-3.5 w-3.5" /> Open envelope
                      </>
                    )}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Opened Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            key="open-when-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#332224]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeLetter.prompt}
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="scrapbook-shadow relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#E9A9BC]/70 bg-[#FFF9F5] p-6 sm:p-10"
            >
              <FloralSprig className="pointer-events-none absolute -top-3 -left-3 w-20 opacity-55" />
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E9A9BC]/60 bg-[#FCE8EF] text-[#795C59] transition-colors hover:bg-[#F8D7E3] hover:text-[#B94763]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-ui mb-2 inline-block rounded-full bg-[#FCE8EF] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#B94763] uppercase">
                {activeLetter.prompt}
              </span>

              <div className="diary-lines mt-3 rounded-2xl border border-[#F8D7E3] bg-[#FFFDFB] px-5 py-6 sm:px-7">
                <p className="font-hand mb-4 text-3xl font-semibold text-[#B94763]">
                  {activeLetter.salutation}
                </p>

                <div className="space-y-4">
                  {activeLetter.body.map((p, i) => (
                    <p key={i} className="font-hand text-2xl leading-[36px] text-[#4C3634]">
                      {p}
                    </p>
                  ))}
                </div>

                <p className="font-hand mt-7 text-right text-2xl font-semibold text-[#B94763]">
                  {activeLetter.closing}
                </p>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setActiveLetter(null)}
                  className="font-ui inline-flex items-center gap-2 rounded-full bg-[#B94763] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#FFF9F5] shadow-sm transition-colors hover:bg-[#9D3751]"
                >
                  Fold & Return to Envelopes ♡
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
