import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { birthdayConfig, MemoryPhoto } from '../data/birthdayConfig';
import { EditorialDividerHeading, WashiTape } from './ScrapbookMotifs';
import { ScrapbookPhoto } from './ScrapbookPhoto';
import { UniquePageTulips } from './TulipMotifs';

export const Stage3Memories: React.FC = () => {
  const photos = birthdayConfig.memories.items;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto: MemoryPhoto | null =
    selectedIndex !== null ? photos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, photos.length]);

  return (
    <section
      id="memories-stage"
      className="relative overflow-hidden bg-[#FCE8EF]/45 px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="memories-heading"
    >
      {/* Blush Pink & Ivory crossed tulips */}
      <UniquePageTulips
        theme="memories"
        className="pointer-events-none absolute top-5 left-2 w-24 opacity-85 sm:top-8 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="memories"
        flip
        className="pointer-events-none absolute top-5 right-2 w-24 opacity-85 sm:top-8 sm:right-10 sm:w-32"
      />

      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.memories.eyebrow}
            title={birthdayConfig.memories.title}
            subtitle={birthdayConfig.memories.subtitle}
            headingId="memories-heading"
          />
        </motion.div>

        {/* Perfectly Aligned 4x2 Polaroid Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -6,
                scale: 1.02,
                transition: { duration: 0.24, ease: 'easeOut' },
              }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
              className="group polaroid-shadow relative flex h-full w-full flex-col rounded-[4px] border border-[#E9A9BC]/45 bg-gradient-to-b from-[#FFFDFB] to-[#FFF6F2] p-3.5 pb-5 text-left transition-all hover:border-[#E9A9BC] hover:shadow-2xl"
              aria-label={`Open memory ${photo.dateLabel}: ${photo.caption}`}
            >
              <WashiTape
                variant={photo.tapeVariant}
                className="absolute -top-3 left-1/2 -translate-x-1/2"
              />

              <div className="w-full overflow-hidden rounded-[2px] border border-[#EED9DF] shadow-inner">
                <ScrapbookPhoto
                  src={photo.image}
                  alt={photo.caption}
                  placeholderLabel={photo.slotLabel}
                  placeholderHint={`/assets/photos/${photo.suggestedFile}`}
                  aspectClass="aspect-[4/3.8]"
                  objectFit="cover"
                  objectPosition={photo.objectPosition || '50% 35%'}
                />
              </div>

              <div className="mt-3.5 flex flex-1 items-start justify-between gap-2 px-1">
                <div>
                  <p className="font-hand text-xl leading-snug text-[#4C3634]">
                    {photo.caption}
                  </p>
                  <p className="font-ui mt-1 text-[11px] font-medium tracking-wider text-[#795C59]/80 uppercase">
                    {photo.dateLabel} • Tap to view
                  </p>
                </div>
                <Heart className="mt-1 h-4 w-4 shrink-0 text-[#E9A9BC] transition-colors group-hover:fill-[#B94763] group-hover:text-[#B94763]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal (displays full uncropped photo) */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#332224]/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
          >
            <motion.div
              key={selectedPhoto.id}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl border border-[#E9A9BC]/50 bg-[#FFF9F5] p-4 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E9A9BC]/60 bg-[#FFF9F5] text-[#795C59] shadow-md transition-colors hover:bg-[#FCE8EF] hover:text-[#B94763]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-lg border border-[#F8D7E3] bg-[#FFFDFB]">
                <ScrapbookPhoto
                  src={selectedPhoto.image}
                  alt={selectedPhoto.caption}
                  placeholderLabel={selectedPhoto.slotLabel}
                  aspectClass="h-[54vh] max-h-[480px] w-full"
                  objectFit="contain"
                />
              </div>

              <div className="mt-4 px-1">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-xs font-semibold tracking-wider text-[#B94763] uppercase">
                    {selectedPhoto.dateLabel}
                  </span>
                  <span className="font-ui text-xs text-[#795C59]">
                    {selectedIndex + 1} / {photos.length}
                  </span>
                </div>
                <h3 className="font-hand mt-1 text-2xl text-[#4C3634] sm:text-3xl">
                  {selectedPhoto.caption}
                </h3>
                <p className="font-body mt-2 rounded-xl border border-dashed border-[#E9A9BC] bg-[#FCE8EF]/45 p-3 text-sm leading-relaxed text-[#795C59]">
                  {selectedPhoto.noteOnBack}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
                  }
                  className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#E9A9BC]/50 bg-[#FCE8EF]/65 px-4 py-1.5 text-xs font-semibold text-[#795C59] transition-colors hover:bg-[#F8D7E3]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                  className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#E9A9BC]/50 bg-[#FCE8EF]/65 px-4 py-1.5 text-xs font-semibold text-[#795C59] transition-colors hover:bg-[#F8D7E3]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
