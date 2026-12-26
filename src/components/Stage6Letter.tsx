import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { EditorialDividerHeading, FloralSprig, PostageStamp, WaxSeal, WashiTape } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

export const Stage6Letter: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      id="letter-stage"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="letter-heading"
    >
      {/* Classic Cherry Red & Cream-White romantic tulips */}
      <UniquePageTulips
        theme="letter"
        className="pointer-events-none absolute top-6 left-2 w-28 opacity-85 sm:left-10 sm:w-36"
      />
      <UniquePageTulips
        theme="letter"
        flip
        className="pointer-events-none absolute right-2 bottom-6 w-28 opacity-85 sm:right-10 sm:w-36"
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
            eyebrow={birthdayConfig.birthdayLetter.eyebrow}
            title={birthdayConfig.birthdayLetter.title}
            subtitle={birthdayConfig.birthdayLetter.subtitle}
            headingId="letter-heading"
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            /* Sealed Stationery Cover */
            <motion.div
              key="sealed-letter"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              onClick={() => setIsOpened(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsOpened(true);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Tap to unfold and read my birthday letter"
              className="scrapbook-shadow stationery-border group relative mx-auto flex max-w-xl cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#E9A9BC]/70 bg-gradient-to-b from-[#FFF9F5] to-[#FCE8EF] px-8 py-14 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <FloralSprig className="pointer-events-none absolute -top-3 -left-3 w-24 opacity-60" />
              <FloralSprig flip className="pointer-events-none absolute -right-3 -bottom-3 w-24 opacity-60" />
              <PostageStamp
                label="JAN 05"
                sublabel="my heart ♡"
                className="absolute top-5 right-5 rotate-6 scale-90"
              />

              <p className="font-hand mb-2 text-2xl text-[#795C59]">
                To {birthdayConfig.recipientName},
              </p>
              <h3 className="font-display mb-6 text-2xl font-semibold text-[#4C3634] sm:text-3xl">
                With All My Heart on Your Birthday
              </h3>

              <motion.div
                whileHover={{ scale: 1.08, rotate: -4 }}
                whileTap={{ scale: 0.95 }}
                className="mb-5"
              >
                <WaxSeal monogram={birthdayConfig.sealMonogram} size="lg" />
              </motion.div>

              <span className="font-ui inline-flex items-center gap-2 rounded-full border border-[#E9A9BC] bg-[#FFF9F5] px-5 py-2 text-xs font-semibold tracking-wider text-[#B94763] uppercase shadow-xs transition-colors group-hover:bg-[#F8D7E3]">
                <MailOpen className="h-3.5 w-3.5" />
                Tap the seal to read my letter ♡
              </span>
            </motion.div>
          ) : (
            /* Unfolded Cream Stationery Letter */
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 24, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="scrapbook-shadow stationery-border relative mx-auto max-w-2xl rounded-2xl border border-[#E9A9BC]/65 bg-[#FFF9F5] p-6 sm:p-12"
            >
              <WashiTape variant="cream" className="absolute -top-3 left-8 -rotate-2" />
              <WashiTape variant="blush" className="absolute -top-3 right-8 rotate-2" />
              <FloralSprig className="pointer-events-none absolute right-2 bottom-2 w-20 opacity-45" />

              <div className="diary-lines relative rounded-xl border border-[#F8D7E3] bg-[#FFFDFB] px-5 py-7 sm:px-9 sm:py-9">
                <div className="mb-6 flex items-center justify-between border-b border-[#F8D7E3] pb-3">
                  <span className="font-hand text-xl text-[#795C59]">
                    {('dateLine' in birthdayConfig.birthdayLetter
                      ? (birthdayConfig.birthdayLetter as { dateLine?: string }).dateLine
                      : undefined) ?? birthdayConfig.birthdayDisplayDate}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    className="font-ui text-[11px] font-semibold tracking-wider text-[#795C59] uppercase underline decoration-dotted underline-offset-4 hover:text-[#B94763]"
                  >
                    Fold Letter
                  </button>
                </div>

                <p className="font-hand mb-5 text-3xl font-semibold text-[#B94763]">
                  {birthdayConfig.birthdayLetter.salutation}
                </p>

                <div className="space-y-5">
                  {birthdayConfig.birthdayLetter.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="font-hand text-2xl leading-[36px] text-[#4C3634]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-end text-right">
                  <p className="font-hand text-2xl text-[#795C59]">
                    {birthdayConfig.birthdayLetter.closing}
                  </p>
                  <p className="font-hand mt-1 text-3xl font-bold text-[#B94763]">
                    {birthdayConfig.birthdayLetter.signature}
                  </p>
                </div>

                {birthdayConfig.birthdayLetter.postscript && (
                  <p className="font-hand mt-8 border-t border-dashed border-[#E9A9BC]/70 pt-4 text-xl text-[#795C59]">
                    {birthdayConfig.birthdayLetter.postscript}
                  </p>
                )}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
