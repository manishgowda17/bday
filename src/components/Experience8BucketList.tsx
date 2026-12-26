import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { birthdayConfig, BucketCategory, BucketListItem } from '../data/birthdayConfig';
import { EditorialDividerHeading, WashiTape } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

const ITEMS_STORAGE_KEY = 'little-world-bucket-items-v1';
const COMPLETED_STORAGE_KEY = 'little-world-bucket-list-v1';

const CATEGORY_OPTIONS: BucketCategory[] = [
  'Places to visit',
  'Food to try',
  'Things to experience',
  'Cute couple activities',
  'Silly adventures',
];

const FILTER_CATEGORIES: ('All' | BucketCategory)[] = ['All', ...CATEGORY_OPTIONS];

export const Experience8BucketList: React.FC = () => {
  const [items, setItems] = useState<BucketListItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(ITEMS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as BucketListItem[];
    } catch {
      // Ignore storage errors cleanly
    }
    return birthdayConfig.bucketList.items;
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<'All' | BucketCategory>('All');
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newCategory, setNewCategory] = useState<BucketCategory>('Cute couple activities');

  useEffect(() => {
    try {
      window.localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) return;

    const item: BucketListItem = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category: newCategory,
      title: trimmedTitle,
      note: newNote.trim(),
    };

    setItems((prev) => [item, ...prev]);
    setNewTitle('');
    setNewNote('');

    if (activeCategory !== 'All' && activeCategory !== newCategory) {
      setActiveCategory('All');
    }
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setCompletedIds((prev) => prev.filter((cId) => cId !== id));
  };

  const toggleItem = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearAllItems = () => {
    setItems([]);
    setCompletedIds([]);
  };

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const completedCount = completedIds.filter((id) => items.some((i) => i.id === id)).length;

  return (
    <section
      id="bucket-list-stage"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="bucket-heading"
    >
      {/* Sunny Yellow & Mint-Sage morning tulips */}
      <UniquePageTulips
        theme="bucket"
        className="pointer-events-none absolute top-6 left-2 w-24 opacity-85 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="bucket"
        flip
        className="pointer-events-none absolute right-2 bottom-6 w-24 opacity-85 sm:right-10 sm:w-32"
      />
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.bucketList.eyebrow}
            title={birthdayConfig.bucketList.title}
            subtitle={birthdayConfig.bucketList.subtitle}
            headingId="bucket-heading"
          />
        </motion.div>

        {/* Notebook Sheet */}
        <div className="scrapbook-shadow notebook-margin stationery-border relative rounded-3xl border border-[#E9A9BC]/55 bg-[#FFF9F5] p-5 pl-7 sm:p-9 sm:pl-14">
          <WashiTape variant="blush" className="absolute -top-3 left-10 -rotate-2" />
          <WashiTape variant="cream" className="absolute -top-3 right-10 rotate-2" />

          {/* Add New Bucket List Dream Form */}
          <form
            onSubmit={handleAddItem}
            className="mb-7 rounded-2xl border border-dashed border-[#E9A9BC] bg-[#FCE8EF]/40 p-4 sm:p-5"
          >
            <p className="font-hand mb-3 text-2xl font-semibold text-[#B94763]">
              Write a dream for us to do together ♡
            </p>

            <div className="grid gap-3 sm:grid-cols-12">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Watch sunset with iced coffee..."
                aria-label="New bucket list option"
                className="font-ui rounded-full border border-[#E9A9BC]/80 bg-[#FFFDFB] px-4 py-2.5 text-sm text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none sm:col-span-7"
              />

              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as BucketCategory)}
                aria-label="Bucket list category"
                className="font-ui rounded-full border border-[#E9A9BC]/80 bg-[#FFFDFB] px-4 py-2.5 text-xs font-semibold text-[#795C59] focus:border-[#B94763] focus:outline-none sm:col-span-5"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Optional cute note (e.g. bring Polaroid camera)..."
                aria-label="Optional note for bucket list item"
                className="font-ui flex-1 rounded-full border border-[#E9A9BC]/65 bg-[#FFFDFB] px-4 py-2 text-xs text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={!newTitle.trim()}
                className="font-ui inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B94763] px-5 py-2.5 text-xs font-semibold text-[#FFF9F5] shadow-sm transition-colors hover:bg-[#9D3751] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                Add Option ♡
              </motion.button>
            </div>
          </form>

          {/* Category Filter Pills */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`font-ui rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#B94763] text-[#FFF9F5] shadow-xs'
                    : 'bg-[#FCE8EF]/80 text-[#795C59] hover:bg-[#F8D7E3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Progress & Clear Strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F8D7E3] bg-[#FCE8EF]/40 px-4 py-3">
            <span className="font-hand flex items-center gap-2 text-xl text-[#4C3634]">
              <Sparkles className="h-4 w-4 text-[#B94763]" />
              {items.length === 0
                ? 'No dreams added yet — start your list above!'
                : `${completedCount} of ${items.length} little dreams checked off`}
            </span>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearAllItems}
                className="font-ui inline-flex items-center gap-1 text-xs font-semibold text-[#795C59] underline decoration-dotted underline-offset-4 hover:text-[#B94763]"
              >
                <RotateCcw className="h-3 w-3" />
                Remove all
              </button>
            )}
          </div>

          {/* Checklist Items or Blank Page Empty State */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E9A9BC]/70 bg-[#FFFDFB]/85 px-6 py-10 text-center">
              <Heart className="mx-auto mb-2.5 h-6 w-6 text-[#E9A9BC]" />
              <p className="font-hand text-2xl text-[#B94763]">
                {items.length === 0
                  ? 'Your page is waiting for your wishes ♡'
                  : `Nothing added under “${activeCategory}” yet`}
              </p>
              <p className="font-body mt-1 text-xs text-[#795C59]">
                Use the box above to add anything you’d love for us to try together.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              <AnimatePresence initial={false}>
                {filteredItems.map((item) => {
                  const checked = completedIds.includes(item.id);
                  return (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -20, scale: 0.96 }}
                      transition={{ duration: 0.28 }}
                      className={`flex items-start gap-3 rounded-2xl border p-4 transition-all ${
                        checked
                          ? 'border-[#E9A9BC] bg-[#FCE8EF]/65'
                          : 'border-[#F8D7E3] bg-[#FFFDFB] hover:border-[#E9A9BC] hover:bg-[#FCE8EF]/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={checked}
                        className="flex flex-1 items-start gap-3.5 text-left focus:outline-none"
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                            checked
                              ? 'border-[#B94763] bg-[#B94763] text-[#FFF9F5]'
                              : 'border-[#E9A9BC] bg-[#FFF9F5]'
                          }`}
                        >
                          {checked && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                            >
                              <Check className="h-4 w-4 stroke-[2.75]" />
                            </motion.span>
                          )}
                        </span>

                        <div className="flex-1">
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="font-ui rounded-full bg-[#E8DDF4]/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#6E538D] uppercase">
                              {item.category}
                            </span>
                          </div>
                          <p
                            className={`font-display text-xl font-semibold transition-colors ${
                              checked
                                ? 'text-[#795C59] line-through opacity-75'
                                : 'text-[#4C3634]'
                            }`}
                          >
                            {item.title}
                          </p>
                          {item.note && (
                            <p className="font-body mt-0.5 text-xs text-[#795C59]">{item.note}</p>
                          )}
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 pt-0.5">
                        <Heart
                          className={`h-4 w-4 shrink-0 transition-all ${
                            checked
                              ? 'scale-110 fill-[#B94763] text-[#B94763]'
                              : 'text-[#E9A9BC]/70'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          title="Remove option"
                          className="rounded-full p-1.5 text-[#795C59]/70 transition-colors hover:bg-[#FCE8EF] hover:text-[#B94763]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
