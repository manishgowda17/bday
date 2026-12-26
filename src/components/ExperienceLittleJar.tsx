import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Heart,
  Plus,
  RotateCcw,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { birthdayConfig, HappyJarNote } from '../data/birthdayConfig';
import { EditorialDividerHeading, RibbonBow, WashiTape } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

const CUSTOM_NOTES_KEY = 'little-world-happy-jar-notes-v1';
const SAVED_NOTES_KEY = 'little-world-happy-jar-saved-v1';
const HIDDEN_NOTES_KEY = 'little-world-happy-jar-hidden-v1';

const STAR_TOKENS = [
  { x: 76, y: 174, color: '#F8D7E3', rotate: -14 },
  { x: 112, y: 186, color: '#E8DDF4', rotate: 18 },
  { x: 146, y: 176, color: '#FBE49D', rotate: -8 },
  { x: 90, y: 152, color: '#F5B59B', rotate: 22 },
  { x: 128, y: 154, color: '#E9A9BC', rotate: -18 },
  { x: 158, y: 148, color: '#DCE8D8', rotate: 12 },
  { x: 82, y: 128, color: '#E8DDF4', rotate: 10 },
  { x: 116, y: 130, color: '#F8D7E3', rotate: -22 },
  { x: 144, y: 122, color: '#FBE49D', rotate: 16 },
  { x: 102, y: 106, color: '#F5B59B', rotate: -12 },
  { x: 134, y: 104, color: '#E9A9BC', rotate: 20 },
];

export const ExperienceLittleJar: React.FC = () => {
  const starterNotes = birthdayConfig.happyJar.notes;

  const [customNotes, setCustomNotes] = useState<HappyJarNote[]>(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_NOTES_KEY);
      return saved ? (JSON.parse(saved) as HappyJarNote[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SAVED_NOTES_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [hiddenIds, setHiddenIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(HIDDEN_NOTES_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const allNotes = [
    ...customNotes,
    ...starterNotes.filter((n) => !hiddenIds.includes(n.id)),
  ];

  const [activeNote, setActiveNote] = useState<HappyJarNote | null>(null);
  const [jarShakeKey, setJarShakeKey] = useState(0);
  const [newNoteText, setNewNoteText] = useState('');
  const [showManageList, setShowManageList] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_NOTES_KEY, JSON.stringify(customNotes));
    } catch {
      // Ignore storage errors
    }
  }, [customNotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_NOTES_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HIDDEN_NOTES_KEY, JSON.stringify(hiddenIds));
    } catch {
      // Ignore storage errors
    }
  }, [hiddenIds]);

  const pullRandomNote = () => {
    if (allNotes.length === 0) return;
    setJarShakeKey((k) => k + 1);

    let candidate = allNotes[Math.floor(Math.random() * allNotes.length)];
    if (allNotes.length > 1 && activeNote && candidate.id === activeNote.id) {
      const others = allNotes.filter((n) => n.id !== activeNote.id);
      candidate = others[Math.floor(Math.random() * others.length)];
    }
    setActiveNote(candidate);
  };

  const toggleSaveInPocket = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDropNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newNoteText.trim();
    if (!cleaned) return;

    const note: HappyJarNote = {
      id: `jar-custom-${Date.now()}`,
      category: `From ${birthdayConfig.recipientName} ♡`,
      text: cleaned,
    };

    setCustomNotes((prev) => [note, ...prev]);
    setNewNoteText('');
    setJarShakeKey((k) => k + 1);
    setActiveNote(note);
  };

  const removeNote = (id: string) => {
    if (customNotes.some((n) => n.id === id)) {
      setCustomNotes((prev) => prev.filter((n) => n.id !== id));
    } else {
      setHiddenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
    setSavedIds((prev) => prev.filter((sId) => sId !== id));
    if (activeNote?.id === id) {
      setActiveNote(null);
    }
  };

  const restoreStarterNotes = () => {
    setHiddenIds([]);
  };

  const savedNotes = allNotes.filter((n) => savedIds.includes(n.id));

  return (
    <section
      id="happy-jar-stage"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="jar-heading"
    >
      {/* Pastel Lavender & Lilac curved tulips */}
      <UniquePageTulips
        theme="story"
        className="pointer-events-none absolute top-6 left-2 w-24 opacity-85 sm:left-10 sm:w-36"
      />
      <UniquePageTulips
        theme="story"
        flip
        className="pointer-events-none absolute right-2 bottom-6 w-24 opacity-80 sm:right-10 sm:w-36"
      />

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <EditorialDividerHeading
            eyebrow={birthdayConfig.happyJar.eyebrow}
            title={birthdayConfig.happyJar.title}
            subtitle={birthdayConfig.happyJar.subtitle}
            headingId="jar-heading"
          />
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Glass Mason Jar Filled With Paper Stars */}
          <div className="flex flex-col items-center lg:col-span-5">
            <motion.button
              key={jarShakeKey}
              type="button"
              onClick={pullRandomNote}
              initial={jarShakeKey > 0 ? { rotate: 0 } : false}
              animate={
                jarShakeKey > 0
                  ? { rotate: [0, -6, 6, -4, 3, 0], scale: [1, 1.03, 1] }
                  : { y: [0, -5, 0] }
              }
              transition={
                jarShakeKey > 0
                  ? { duration: 0.48 }
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Tap the jar to pull out a folded paper star note"
              className="group relative cursor-pointer focus:outline-none"
            >
              <svg
                viewBox="0 0 220 250"
                className="w-60 drop-shadow-[0_18px_30px_rgba(121,92,89,0.16)] sm:w-64"
              >
                <ellipse cx="110" cy="145" rx="90" ry="85" fill="#FCE8EF" fillOpacity="0.65" />
                <rect x="68" y="24" width="84" height="18" rx="6" fill="#E9A9BC" stroke="#B94763" strokeOpacity="0.3" strokeWidth="1.5" />
                <rect x="62" y="38" width="96" height="12" rx="5" fill="#F8D7E3" stroke="#E9A9BC" strokeWidth="1.5" />
                <path
                  d="M66 50 L66 64 Q44 74 44 98 L44 196 Q44 222 72 222 L148 222 Q176 222 176 196 L176 98 Q176 74 154 64 L154 50 Z"
                  fill="#FFFDFB"
                  fillOpacity="0.72"
                  stroke="#E9A9BC"
                  strokeWidth="2.5"
                />

                {STAR_TOKENS.map((star, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${star.x} ${star.y}) rotate(${star.rotate})`}
                  >
                    <path
                      d="M0 -13 L3.8 -4.5 L13 -3.8 L6 2.2 L8.2 11.2 L0 6.4 L-8.2 11.2 L-6 2.2 L-13 -3.8 L-3.8 -4.5 Z"
                      fill={star.color}
                      stroke="#795C59"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />
                  </g>
                ))}

                <path d="M58 92 L58 190" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
                <path d="M68 100 L68 145" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M62 56 Q110 66 158 56 L156 64 Q110 74 64 64 Z" fill="#B94763" fillOpacity="0.82" />
                <circle cx="110" cy="64" r="5" fill="#E9A9BC" />

                <g transform="translate(124 68) rotate(8)">
                  <line x1="0" y1="-6" x2="6" y2="8" stroke="#B94763" strokeWidth="1.4" />
                  <rect x="-12" y="8" width="54" height="24" rx="6" fill="#FFF9F5" stroke="#E9A9BC" strokeWidth="1.4" />
                  <text
                    x="15"
                    y="24"
                    textAnchor="middle"
                    fill="#B94763"
                    fontSize="11"
                    fontFamily="Caveat, cursive"
                    fontWeight="600"
                  >
                    For {birthdayConfig.recipientName} ♡
                  </text>
                </g>
              </svg>
            </motion.button>

            <motion.button
              type="button"
              onClick={pullRandomNote}
              disabled={allNotes.length === 0}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="font-ui mt-3 inline-flex items-center gap-2 rounded-full bg-[#B94763] px-7 py-3 text-sm font-semibold text-[#FFF9F5] shadow-md transition-colors hover:bg-[#9D3751] disabled:opacity-50"
            >
              <Star className="h-4 w-4 fill-current" />
              {activeNote ? 'Pull Another Star ♡' : 'Pull a Happy Note ♡'}
            </motion.button>
          </div>

          {/* Right: Unfolded Paper Star Card + Add / Remove Notes */}
          <div className="space-y-5 lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeNote ? (
                <motion.div
                  key={activeNote.id}
                  initial={{ opacity: 0, y: 18, scale: 0.95, rotate: -1.5 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="scrapbook-shadow stationery-border relative rounded-3xl border border-[#E9A9BC]/70 bg-gradient-to-br from-[#FFF9F5] to-[#FCE8EF]/70 p-6 sm:p-8"
                >
                  <WashiTape variant="lavender" className="absolute -top-3 left-10 -rotate-2" />
                  <RibbonBow className="absolute -top-4 right-8 h-8 w-11" color="#E9A9BC" />

                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#E8DDF4] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#6E538D] uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      {activeNote.category}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSaveInPocket(activeNote.id)}
                        aria-pressed={savedIds.includes(activeNote.id)}
                        className={`font-ui inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                          savedIds.includes(activeNote.id)
                            ? 'bg-[#B94763] text-[#FFF9F5]'
                            : 'bg-[#FFFDFB] text-[#B94763] ring-1 ring-[#E9A9BC]'
                        }`}
                      >
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        {savedIds.includes(activeNote.id) ? 'Saved in Pocket ♡' : 'Keep in Pocket'}
                      </button>

                      <button
                        type="button"
                        onClick={() => removeNote(activeNote.id)}
                        aria-label="Remove this note from jar"
                        title="Remove note"
                        className="rounded-full bg-[#FFFDFB] p-1.5 text-[#795C59] ring-1 ring-[#E9A9BC]/60 transition-colors hover:bg-[#FCE8EF] hover:text-[#B94763]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="font-hand my-4 text-3xl leading-snug text-[#4C3634] sm:text-4xl">
                    “{activeNote.text}”
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="jar-empty-prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="scrapbook-shadow stationery-border rounded-3xl border border-dashed border-[#E9A9BC] bg-[#FFF9F5]/90 p-8 text-center"
                >
                  <Heart className="mx-auto mb-3 h-7 w-7 fill-[#F8D7E3] text-[#B94763]" />
                  <h3 className="font-display text-2xl font-semibold text-[#4C3634]">
                    {allNotes.length} Paper Stars Waiting Inside
                  </h3>
                  <p className="font-hand mt-1.5 text-2xl text-[#795C59]">
                    {allNotes.length > 0
                      ? 'Tap the glass jar or click “Pull a Happy Note ♡” to unfold a little star!'
                      : 'Add a sweet note below to fill our jar with stars!'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Add Note Into the Jar */}
            <form
              onSubmit={handleDropNote}
              className="scrapbook-shadow rounded-2xl border border-[#E9A9BC]/50 bg-[#FFF9F5] p-4 sm:p-5"
            >
              <label
                htmlFor="drop-star-input"
                className="font-hand mb-2 block text-xl font-semibold text-[#B94763]"
              >
                Add a happy note or love voucher into our jar ♡
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="drop-star-input"
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Write a sweet memory, wish, or note..."
                  className="font-ui flex-1 rounded-full border border-[#E9A9BC]/75 bg-[#FFFDFB] px-4 py-2.5 text-sm text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!newNoteText.trim()}
                  className="font-ui inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FCE8EF] px-5 py-2.5 text-xs font-semibold text-[#B94763] ring-1 ring-[#E9A9BC] transition-colors hover:bg-[#F8D7E3] disabled:opacity-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Jar
                </button>
              </div>
            </form>

            {/* Manage All Notes (Add / Remove) */}
            <div className="rounded-2xl border border-[#E9A9BC]/45 bg-[#FFF9F5]/85 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowManageList((s) => !s)}
                  className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold text-[#795C59] hover:text-[#B94763]"
                >
                  {showManageList ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  Manage Notes in Jar ({allNotes.length})
                </button>

                {hiddenIds.length > 0 && (
                  <button
                    type="button"
                    onClick={restoreStarterNotes}
                    className="font-ui inline-flex items-center gap-1 text-[11px] font-semibold text-[#B94763] underline decoration-dotted underline-offset-4"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Restore starter notes
                  </button>
                )}
              </div>

              <AnimatePresence>
                {showManageList && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1"
                  >
                    {allNotes.map((note) => (
                      <li
                        key={note.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#F8D7E3] bg-[#FFFDFB] px-3 py-2"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveNote(note)}
                          className="font-hand flex-1 text-left text-lg leading-snug text-[#4C3634] hover:text-[#B94763]"
                        >
                          ★ {note.text}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeNote(note.id)}
                          aria-label={`Remove note: ${note.text}`}
                          title="Remove note"
                          className="shrink-0 rounded-full p-1 text-[#795C59]/70 transition-colors hover:bg-[#FCE8EF] hover:text-[#B94763]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Pocket of Saved Favourite Notes */}
            {savedNotes.length > 0 && (
              <div className="rounded-2xl border border-[#E8DDF4] bg-[#F3EEFA]/65 p-4">
                <p className="font-ui mb-2.5 text-xs font-bold tracking-wider text-[#6E538D] uppercase">
                  Saved in Your Pocket ({savedNotes.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {savedNotes.map((note) => (
                    <div
                      key={note.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9A9BC]/60 bg-[#FFFDFB] py-1 pr-2 pl-3 shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveNote(note)}
                        className="font-hand text-left text-lg text-[#4C3634] hover:text-[#B94763]"
                      >
                        ★ {note.text}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveInPocket(note.id)}
                        aria-label={`Remove "${note.text}" from pocket`}
                        className="rounded-full p-0.5 text-[#795C59]/70 hover:bg-[#FCE8EF] hover:text-[#B94763]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
