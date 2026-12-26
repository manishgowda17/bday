import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ImagePlus, Plus, RotateCcw, Sparkles, Star, Trash2, X } from 'lucide-react';
import {
  birthdayConfig,
  VisionCard,
  VisionPalette,
  VisionPillar,
} from '../data/birthdayConfig';
import { EditorialDividerHeading, PostageStamp, RibbonBow, WashiTape } from './ScrapbookMotifs';
import { ScrapbookPhoto } from './ScrapbookPhoto';
import { UniquePageTulips } from './TulipMotifs';

const CUSTOM_PINS_KEY = 'little-world-vision-pins-2027-v1';
const CLAIMED_PINS_KEY = 'little-world-vision-claimed-2027-v1';
const CARD_PHOTOS_KEY = 'little-world-vision-photos-2027-v1';
const HIDDEN_CARDS_KEY = 'little-world-vision-hidden-2027-v1';

const PILLARS: ('All Dreams' | VisionPillar)[] = [
  'All Dreams',
  'Love & Us',
  'Adventures',
  'Big Goals',
  'Cosy Rituals',
];

const PILLAR_OPTIONS: VisionPillar[] = [
  'Love & Us',
  'Adventures',
  'Big Goals',
  'Cosy Rituals',
];

const PALETTE_OPTIONS: { value: VisionPalette; label: string; dot: string }[] = [
  { value: 'blush', label: 'Blush', dot: 'bg-[#F8D7E3]' },
  { value: 'lavender', label: 'Lavender', dot: 'bg-[#E8DDF4]' },
  { value: 'cream', label: 'Cream', dot: 'bg-[#F6E6D8]' },
  { value: 'sage', label: 'Sage', dot: 'bg-[#DCE8D8]' },
];

const cardSurfaceStyles: Record<
  VisionPalette,
  { bg: string; border: string; badge: string; tape: 'blush' | 'lavender' | 'cream' | 'cherry' }
> = {
  blush: {
    bg: 'from-[#FFFDFB] to-[#FCE8EF]/90',
    border: 'border-[#E9A9BC]/65',
    badge: 'bg-[#F8D7E3] text-[#B94763]',
    tape: 'blush',
  },
  lavender: {
    bg: 'from-[#FFFDFB] to-[#EFE8FA]/90',
    border: 'border-[#CBB8E6]/70',
    badge: 'bg-[#E8DDF4] text-[#6B4E91]',
    tape: 'lavender',
  },
  cream: {
    bg: 'from-[#FFFDFB] to-[#FAF0E6]/95',
    border: 'border-[#E2C8B6]/75',
    badge: 'bg-[#F5E4D3] text-[#795C59]',
    tape: 'cream',
  },
  sage: {
    bg: 'from-[#FFFDFB] to-[#EBF2E8]/90',
    border: 'border-[#C2D4BC]/75',
    badge: 'bg-[#DCE8D8] text-[#4E6E47]',
    tape: 'cream',
  },
};

/**
 * Resizes and compresses a selected device image cleanly so it stores
 * reliably in localStorage without hitting browser quota limits.
 */
function readImageAsCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image'));
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const ExperienceVisionBoard2027: React.FC = () => {
  const starterCards = birthdayConfig.visionBoard2027.cards;

  const [customCards, setCustomCards] = useState<VisionCard[]>(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_PINS_KEY);
      return saved ? (JSON.parse(saved) as VisionCard[]) : [];
    } catch {
      return [];
    }
  });

  const [claimedIds, setClaimedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CLAIMED_PINS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [photoOverrides, setPhotoOverrides] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(CARD_PHOTOS_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  const [hiddenCardIds, setHiddenCardIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(HIDDEN_CARDS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activePillar, setActivePillar] = useState<'All Dreams' | VisionPillar>('All Dreams');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newPillar, setNewPillar] = useState<VisionPillar>('Love & Us');
  const [newPalette, setNewPalette] = useState<VisionPalette>('blush');
  const [newPhotoDataUrl, setNewPhotoDataUrl] = useState('');
  const [photoError, setPhotoError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_PINS_KEY, JSON.stringify(customCards));
    } catch {
      // Ignore storage quota errors
    }
  }, [customCards]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CLAIMED_PINS_KEY, JSON.stringify(claimedIds));
    } catch {
      // Ignore storage errors
    }
  }, [claimedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CARD_PHOTOS_KEY, JSON.stringify(photoOverrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [photoOverrides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HIDDEN_CARDS_KEY, JSON.stringify(hiddenCardIds));
    } catch {
      // Ignore storage errors
    }
  }, [hiddenCardIds]);

  const allCards = [
    ...customCards,
    ...starterCards.filter((c) => !hiddenCardIds.includes(c.id)),
  ];
  const visibleCards =
    activePillar === 'All Dreams'
      ? allCards
      : allCards.filter((card) => card.pillar === activePillar);

  const toggleClaimed = (id: string) => {
    setClaimedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNewFormPhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setPhotoError('');
      const compressed = await readImageAsCompressedDataUrl(file);
      setNewPhotoDataUrl(compressed);
    } catch {
      setPhotoError('Could not load that image — please try another photo.');
    }
  };

  const handleCardPhotoReplace = async (
    cardId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await readImageAsCompressedDataUrl(file);
      setPhotoOverrides((prev) => ({ ...prev, [cardId]: compressed }));
    } catch {
      // Ignore invalid image files cleanly
    }
  };

  const handleRemoveCardPhoto = (card: VisionCard) => {
    if (card.isCustom) {
      setCustomCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, image: '', kind: 'note' } : c))
      );
    }
    setPhotoOverrides((prev) => ({ ...prev, [card.id]: '' }));
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title && !newPhotoDataUrl) return;

    const tilts = [-2, 1.5, -1.2, 2.2];
    const card: VisionCard = {
      id: `vision-custom-${Date.now()}`,
      pillar: newPillar,
      kind: newPhotoDataUrl ? 'photo' : 'note',
      title: title || 'Our 2027 Vision ♡',
      caption: newCaption.trim() || 'Pinned by us for an unforgettable 2027 ♡',
      image: newPhotoDataUrl || undefined,
      palette: newPalette,
      rotation: tilts[customCards.length % tilts.length],
      pinStyle: customCards.length % 2 === 0 ? 'pearl' : 'tape',
      isCustom: true,
    };

    setCustomCards((prev) => [card, ...prev]);
    setClaimedIds((prev) => [...prev, card.id]);
    setNewTitle('');
    setNewCaption('');
    setNewPhotoDataUrl('');
    setPhotoError('');
    setShowAddForm(false);
    setActivePillar('All Dreams');
  };

  const removeAnyCard = (card: VisionCard) => {
    if (card.isCustom) {
      setCustomCards((prev) => prev.filter((c) => c.id !== card.id));
    } else {
      setHiddenCardIds((prev) => (prev.includes(card.id) ? prev : [...prev, card.id]));
    }
    setClaimedIds((prev) => prev.filter((cId) => cId !== card.id));
    setPhotoOverrides((prev) => {
      const next = { ...prev };
      delete next[card.id];
      return next;
    });
  };

  const claimedCount = claimedIds.filter((id) => allCards.some((c) => c.id === id)).length;

  return (
    <section
      id="vision-board-stage"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF3EC]/75 via-[#FCE8EF]/40 to-[#F3EEFA]/55 px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="vision-heading"
    >
      <UniquePageTulips
        theme="vision"
        className="pointer-events-none absolute top-6 left-2 w-28 opacity-90 sm:left-8 sm:w-36"
      />
      <UniquePageTulips
        theme="vision"
        flip
        className="pointer-events-none absolute right-2 bottom-6 w-28 opacity-90 sm:right-8 sm:w-36"
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.visionBoard2027.eyebrow}
            title={birthdayConfig.visionBoard2027.title}
            subtitle={birthdayConfig.visionBoard2027.subtitle}
            headingId="vision-heading"
          />
        </motion.div>

        <div className="scrapbook-shadow stationery-border relative rounded-[2.25rem] border-2 border-[#E2C8B6]/75 bg-gradient-to-b from-[#FFF9F4] via-[#FCF4EE] to-[#FDF6F8] p-5 sm:p-9">
          <RibbonBow
            className="absolute -top-5 left-1/2 h-9 w-12 -translate-x-1/2"
            color="#E9A9BC"
          />
          <PostageStamp
            label="2027"
            sublabel="our year ✨"
            className="absolute top-4 right-4 hidden rotate-6 scale-90 sm:inline-flex"
          />

          <div className="mx-auto mb-7 max-w-2xl rounded-2xl border border-dashed border-[#E9A9BC]/70 bg-[#FFFDFB]/90 px-5 py-4 text-center shadow-xs">
            <span className="font-ui block text-[10px] font-bold tracking-[0.24em] text-[#B94763] uppercase">
              Our 2027 Intention
            </span>
            <p className="font-hand mt-1 text-2xl font-semibold text-[#4C3634] sm:text-3xl">
              “{birthdayConfig.visionBoard2027.yearMantra}”
            </p>
          </div>

          {/* Filter Pills + Pin Dream Button */}
          <div className="mb-8 flex flex-col items-center justify-between gap-4 border-b border-[#E9A9BC]/35 pb-6 md:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {PILLARS.map((pillar) => (
                <button
                  key={pillar}
                  type="button"
                  onClick={() => setActivePillar(pillar)}
                  className={`font-ui rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activePillar === pillar
                      ? 'bg-[#B94763] text-[#FFF9F5] shadow-xs'
                      : 'bg-[#FFFDFB] text-[#795C59] ring-1 ring-[#E9A9BC]/45 hover:bg-[#FCE8EF]'
                  }`}
                >
                  {pillar}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#FFFDFB] px-3.5 py-1.5 text-xs font-semibold text-[#795C59] ring-1 ring-[#E9A9BC]/40">
                <Star className="h-3.5 w-3.5 fill-[#E7B978] text-[#D89B48]" />
                {claimedCount} / {allCards.length} claimed
              </span>

              {hiddenCardIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHiddenCardIds([])}
                  className="font-ui inline-flex items-center gap-1 rounded-full bg-[#FFFDFB] px-3 py-1.5 text-xs font-semibold text-[#B94763] ring-1 ring-[#E9A9BC]/60 hover:bg-[#FCE8EF]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Restore cards
                </button>
              )}

              <motion.button
                type="button"
                onClick={() => setShowAddForm((s) => !s)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#B94763] px-4 py-2 text-xs font-semibold text-[#FFF9F5] shadow-sm transition-colors hover:bg-[#9D3751]"
              >
                {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                {showAddForm ? 'Close' : 'Pin a 2027 Dream / Photo'}
              </motion.button>
            </div>
          </div>

          {/* Add Custom 2027 Vision Card Drawer (with Device Photo Upload) */}
          <AnimatePresence>
            {showAddForm && (
              <motion.form
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 28 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleAddCard}
                className="overflow-hidden rounded-2xl border border-[#E9A9BC] bg-[#FFFDFB] p-5 shadow-sm"
              >
                <p className="font-hand mb-3 text-2xl font-semibold text-[#B94763]">
                  Pin your own vision or photo onto our 2027 board ✨
                </p>

                <div className="grid gap-3 sm:grid-cols-12">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Your 2027 vision headline (e.g. Our dream coastal getaway)..."
                    aria-label="2027 vision title"
                    className="font-ui rounded-full border border-[#E9A9BC]/80 bg-[#FFF9F5] px-4 py-2.5 text-sm text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none sm:col-span-8"
                  />

                  <select
                    value={newPillar}
                    onChange={(e) => setNewPillar(e.target.value as VisionPillar)}
                    aria-label="2027 vision pillar"
                    className="font-ui rounded-full border border-[#E9A9BC]/80 bg-[#FFF9F5] px-4 py-2.5 text-xs font-semibold text-[#795C59] focus:border-[#B94763] focus:outline-none sm:col-span-4"
                  >
                    {PILLAR_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  rows={2}
                  placeholder="Describe how it feels or why it matters to us in 2027..."
                  aria-label="2027 vision description"
                  className="font-body mt-3 w-full rounded-2xl border border-[#E9A9BC]/70 bg-[#FFF9F5] px-4 py-2.5 text-sm text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none"
                />

                {/* Device Photo Upload + Preview */}
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <label className="font-ui inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E9A9BC] bg-[#FCE8EF]/75 px-4 py-2 text-xs font-semibold text-[#B94763] transition-colors hover:bg-[#F8D7E3]">
                    <ImagePlus className="h-4 w-4" />
                    <span>{newPhotoDataUrl ? 'Change Photo' : 'Add Photo from Device'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleNewFormPhotoSelect}
                      className="sr-only"
                    />
                  </label>

                  {newPhotoDataUrl && (
                    <div className="flex items-center gap-2 rounded-xl border border-[#E9A9BC]/70 bg-[#FFF9F5] p-1.5 pr-3">
                      <img
                        src={newPhotoDataUrl}
                        alt="Selected vision preview"
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setNewPhotoDataUrl('')}
                        className="font-ui inline-flex items-center gap-1 text-xs font-semibold text-[#795C59] hover:text-[#B94763]"
                      >
                        <X className="h-3.5 w-3.5" />
                        Remove Photo
                      </button>
                    </div>
                  )}

                  {photoError && (
                    <span className="font-ui text-xs font-semibold text-[#B94763]">
                      {photoError}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F8D7E3] pt-3">
                  <div className="flex items-center gap-2">
                    <span className="font-ui text-xs font-semibold text-[#795C59]">
                      Paper shade:
                    </span>
                    {PALETTE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setNewPalette(opt.value)}
                        aria-label={`Select ${opt.label} paper`}
                        title={opt.label}
                        className={`h-6 w-6 rounded-full border-2 transition-transform ${opt.dot} ${
                          newPalette === opt.value
                            ? 'scale-115 border-[#B94763]'
                            : 'border-[#795C59]/25'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={!newTitle.trim() && !newPhotoDataUrl}
                    className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#B94763] px-5 py-2 text-xs font-semibold text-[#FFF9F5] shadow-xs transition-colors hover:bg-[#9D3751] disabled:opacity-50"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Pin to 2027 Board ♡
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Pinterest Masonry Vision Collage */}
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {visibleCards.map((card, idx) => {
              const surface = cardSurfaceStyles[card.palette];
              const isClaimed = claimedIds.includes(card.id);
              const hasOverride = Object.prototype.hasOwnProperty.call(photoOverrides, card.id);
              const effectiveImage = hasOverride ? photoOverrides[card.id] : (card.image || '');

              return (
                <motion.div
                  key={card.id}
                  layout
                  initial={{ opacity: 0, y: 20, rotate: card.rotation }}
                  whileInView={{ opacity: 1, y: 0, rotate: card.rotation }}
                  whileHover={{ y: -5, rotate: 0, scale: 1.015 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                  className={`polaroid-shadow relative break-inside-avoid rounded-2xl border bg-gradient-to-br p-5 transition-shadow ${surface.bg} ${surface.border} ${
                    isClaimed ? 'ring-2 ring-[#E7B978]/80' : ''
                  }`}
                >
                  {card.pinStyle === 'pearl' ? (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border border-[#E9A9BC] bg-gradient-to-br from-[#FFFFFF] via-[#FCE8EF] to-[#E9A9BC] shadow-sm"
                    />
                  ) : (
                    <WashiTape
                      variant={surface.tape}
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 ${
                        idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
                      }`}
                    />
                  )}

                  <div className="mb-3 flex items-center justify-between gap-2 pt-1">
                    <span
                      className={`font-ui rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${surface.badge}`}
                    >
                      {card.pillar}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeAnyCard(card)}
                      aria-label={`Remove ${card.title}`}
                      title="Remove card"
                      className="rounded-full p-1 text-[#795C59]/70 transition-colors hover:bg-[#FFF9F5] hover:text-[#B94763]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Photo Vignette Card (supports adding/removing device photos) */}
                  {(card.kind === 'photo' || Boolean(effectiveImage)) && (
                    <div className="mb-3.5">
                      <div className="overflow-hidden rounded-lg border border-[#FFF9F5] bg-[#FFFDFB] p-1.5 shadow-xs">
                        <ScrapbookPhoto
                          src={effectiveImage}
                          alt={card.title}
                          placeholderTheme={card.placeholderTheme || 'stars'}
                          aspectClass="aspect-[4/3]"
                        />
                      </div>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <label className="font-ui inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FFFDFB]/90 px-2.5 py-1 text-[11px] font-semibold text-[#B94763] ring-1 ring-[#E9A9BC]/60 transition-colors hover:bg-[#FCE8EF]">
                          <ImagePlus className="h-3 w-3" />
                          <span>{effectiveImage ? 'Change photo' : 'Add photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleCardPhotoReplace(card.id, e)}
                            className="sr-only"
                          />
                        </label>

                        {effectiveImage && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCardPhoto(card)}
                            className="font-ui inline-flex items-center gap-1 rounded-full bg-[#FFFDFB]/90 px-2.5 py-1 text-[11px] font-semibold text-[#795C59] ring-1 ring-[#E9A9BC]/40 transition-colors hover:bg-[#FCE8EF] hover:text-[#B94763]"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove photo
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {card.kind === 'affirmation' ? (
                    <div className="my-2 rounded-xl border border-dashed border-[#E9A9BC]/70 bg-[#FFFDFB]/80 px-4 py-5 text-center">
                      <Sparkles className="mx-auto mb-2 h-4 w-4 text-[#D89B48]" />
                      <h3 className="font-hand text-2xl leading-snug font-semibold text-[#B94763] sm:text-3xl">
                        “{card.title}”
                      </h3>
                      <p className="font-body mt-2 text-xs leading-relaxed text-[#795C59]">
                        {card.caption}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-display mb-1.5 text-2xl font-semibold text-[#4C3634]">
                        {card.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-[#795C59]">
                        {card.caption}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-[#E9A9BC]/30 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleClaimed(card.id)}
                      aria-pressed={isClaimed}
                      className={`font-ui inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                        isClaimed
                          ? 'bg-[#FCE8EF] text-[#B94763] ring-1 ring-[#E7B978]'
                          : 'bg-[#FFFDFB]/85 text-[#795C59] hover:bg-[#FCE8EF]/70 hover:text-[#B94763]'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          isClaimed ? 'fill-[#B94763] text-[#FFF9F5]' : 'text-[#E9A9BC]'
                        }`}
                      />
                      {isClaimed ? 'Claimed for 2027 ✨' : 'Claim this dream ♡'}
                    </button>

                    <span className="font-hand text-base text-[#795C59]/80">2027</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
