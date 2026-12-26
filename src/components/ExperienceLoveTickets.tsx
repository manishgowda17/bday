import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Plus, RotateCcw, Sparkles, Ticket, Trash2 } from 'lucide-react';
import { birthdayConfig, LoveTicket, TicketPalette } from '../data/birthdayConfig';
import { EditorialDividerHeading, RibbonBow, WashiTape } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

const REVEALED_STORAGE_KEY = 'little-world-tickets-revealed-v1';
const CLAIMED_STORAGE_KEY = 'little-world-tickets-claimed-v1';
const CUSTOM_TICKETS_KEY = 'little-world-tickets-custom-v1';
const HIDDEN_TICKETS_KEY = 'little-world-tickets-hidden-v1';

const PALETTE_STYLES: Record<
  TicketPalette,
  {
    cardBg: string;
    stubBg: string;
    border: string;
    pillBg: string;
    pillText: string;
    notchBg: string;
  }
> = {
  blush: {
    cardBg: 'bg-gradient-to-br from-[#FFF9FB] via-[#FCE8EF] to-[#F8D7E3]/80',
    stubBg: 'bg-[#F8D7E3]/55',
    border: 'border-[#E9A9BC]/70',
    pillBg: 'bg-[#FFF9F5]',
    pillText: 'text-[#B94763]',
    notchBg: 'bg-[#FFF9F5]',
  },
  lavender: {
    cardBg: 'bg-gradient-to-br from-[#FCF9FE] via-[#F2EBFB] to-[#E8DDF4]/85',
    stubBg: 'bg-[#E8DDF4]/65',
    border: 'border-[#C9B2E6]/75',
    pillBg: 'bg-[#FFF9F5]',
    pillText: 'text-[#7A549E]',
    notchBg: 'bg-[#FFF9F5]',
  },
  cream: {
    cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F5] to-[#FAE9DC]/75',
    stubBg: 'bg-[#F6E4D4]/60',
    border: 'border-[#E5C1A8]/75',
    pillBg: 'bg-[#FCE8EF]',
    pillText: 'text-[#9F4E5F]',
    notchBg: 'bg-[#FFF9F5]',
  },
  peach: {
    cardBg: 'bg-gradient-to-br from-[#FFFBF8] via-[#FDECE3] to-[#F9D5C6]/75',
    stubBg: 'bg-[#F9D5C6]/55',
    border: 'border-[#E9A99B]/75',
    pillBg: 'bg-[#FFF9F5]',
    pillText: 'text-[#B24E5B]',
    notchBg: 'bg-[#FFF9F5]',
  },
};

interface FoilOverlayProps {
  ticketId: string;
  resetToken: number;
  onReveal: (id: string) => void;
  onProgress: (pct: number) => void;
}

/**
 * Interactive rose-gold foil <canvas> overlay that rubs away smoothly under mouse or touch.
 */
const ScratchFoilCanvas: React.FC<FoilOverlayProps> = ({
  ticketId,
  resetToken,
  onReveal,
  onProgress,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const revealedDoneRef = useRef(false);

  const paintFoil = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = Math.max(220, Math.round(container.clientWidth));
    const height = Math.max(120, Math.round(container.clientHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Rose-gold & pearl shimmer metallic gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#F7DCE4');
    grad.addColorStop(0.28, '#E6A6B8');
    grad.addColorStop(0.55, '#F9E7DD');
    grad.addColorStop(0.82, '#DF96AB');
    grad.addColorStop(1, '#F2C5D3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle foil sheen diagonal stripes
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 10;
    for (let x = -height; x < width + height; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.65, height);
      ctx.stroke();
    }
    ctx.restore();

    // Delicate inner dotted foil border
    ctx.save();
    ctx.strokeStyle = 'rgba(185, 71, 99, 0.3)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(8, 8, width - 16, height - 16);
    ctx.restore();

    // Tiny scattered sparkles & hearts across the foil
    ctx.save();
    ctx.fillStyle = 'rgba(255, 250, 248, 0.65)';
    ctx.font = '600 13px Quicksand, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const glyphs = ['✦', '♡', '✿', '✧'];
    for (let gx = 28; gx < width - 20; gx += 46) {
      for (let gy = 24; gy < height - 16; gy += 38) {
        const idx = Math.floor((gx + gy) / 17) % glyphs.length;
        ctx.fillText(glyphs[idx], gx, gy);
      }
    }
    ctx.restore();

    // Center prompt badge
    const pillW = Math.min(200, width - 36);
    const pillH = 38;
    const px = (width - pillW) / 2;
    const py = (height - pillH) / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(255, 249, 245, 0.88)';
    ctx.beginPath();
    ctx.roundRect(px, py, pillW, pillH, 19);
    ctx.fill();
    ctx.strokeStyle = 'rgba(185, 71, 99, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#B94763';
    ctx.font = '700 12px Quicksand, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH FOIL HERE ♡', width / 2, height / 2 + 0.5);
    ctx.restore();

    revealedDoneRef.current = false;
    strokeCountRef.current = 0;
  }, []);

  useEffect(() => {
    paintFoil();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    let prevWidth = Math.round(container.clientWidth);
    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0]?.contentRect.width || 0);
      if (Math.abs(nextWidth - prevWidth) > 12 && !revealedDoneRef.current) {
        prevWidth = nextWidth;
        paintFoil();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [paintFoil, resetToken]);

  const checkScratchedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealedDoneRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;
    const data = ctx.getImageData(0, 0, width, height).data;

    // Sample every 16th pixel for fast, smooth progress checking
    let total = 0;
    let cleared = 0;
    const step = 16 * 4;
    for (let i = 3; i < data.length; i += step) {
      total += 1;
      if (data[i] < 40) cleared += 1;
    }

    const pct = total > 0 ? Math.round((cleared / total) * 100) : 0;
    onProgress(pct);
    if (pct >= 42) {
      revealedDoneRef.current = true;
      onReveal(ticketId);
    }
  }, [onProgress, onReveal, ticketId]);

  const eraseAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedDoneRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = canvas.width / Math.max(1, rect.width);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkScratchedPercent();
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 overflow-hidden rounded-xl"
      style={{ touchAction: 'none' }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Scratch-off foil covering a love pass"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          isDrawingRef.current = true;
          lastPointRef.current = null;
          eraseAt(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!isDrawingRef.current) return;
          eraseAt(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          isDrawingRef.current = false;
          lastPointRef.current = null;
          checkScratchedPercent();
        }}
        onPointerCancel={() => {
          isDrawingRef.current = false;
          lastPointRef.current = null;
        }}
        className="h-full w-full cursor-crosshair select-none"
      />
    </div>
  );
};

export const ExperienceLoveTickets: React.FC = () => {
  const starterTickets = birthdayConfig.loveTickets.items;

  const [customTickets, setCustomTickets] = useState<LoveTicket[]>(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_TICKETS_KEY);
      return saved ? (JSON.parse(saved) as LoveTicket[]) : [];
    } catch {
      return [];
    }
  });

  const [hiddenIds, setHiddenIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(HIDDEN_TICKETS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [revealedIds, setRevealedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(REVEALED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [claimedIds, setClaimedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CLAIMED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [progressById, setProgressById] = useState<Record<string, number>>({});
  const [resetTokens, setResetTokens] = useState<Record<string, number>>({});
  const [justPoppedId, setJustPoppedId] = useState<string | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPromise, setNewPromise] = useState('');
  const [newPalette, setNewPalette] = useState<TicketPalette>('blush');

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_TICKETS_KEY, JSON.stringify(customTickets));
    } catch {
      // Ignore storage errors
    }
  }, [customTickets]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HIDDEN_TICKETS_KEY, JSON.stringify(hiddenIds));
    } catch {
      // Ignore storage errors
    }
  }, [hiddenIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVEALED_STORAGE_KEY, JSON.stringify(revealedIds));
    } catch {
      // Ignore storage errors
    }
  }, [revealedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CLAIMED_STORAGE_KEY, JSON.stringify(claimedIds));
    } catch {
      // Ignore storage errors
    }
  }, [claimedIds]);

  const tickets: LoveTicket[] = [
    ...starterTickets.filter((t) => !hiddenIds.includes(t.id)),
    ...customTickets,
  ];

  const handleReveal = useCallback((id: string) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setJustPoppedId(id);
    window.setTimeout(() => {
      setJustPoppedId((curr) => (curr === id ? null : curr));
    }, 1500);
  }, []);

  const handleReFoil = (id: string) => {
    setRevealedIds((prev) => prev.filter((x) => x !== id));
    setClaimedIds((prev) => prev.filter((x) => x !== id));
    setProgressById((prev) => ({ ...prev, [id]: 0 }));
    setResetTokens((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handleToggleClaim = (id: string) => {
    setClaimedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;

    const nextNum = 109 + customTickets.length;
    const created: LoveTicket = {
      id: `custom-tkt-${Date.now()}`,
      serial: `NO. 0${nextNum}`,
      tag: 'Custom Wish',
      title,
      promise:
        newPromise.trim() ||
        `Specially requested by ${birthdayConfig.recipientNickname} — redeemable anytime with love!`,
      palette: newPalette,
      isCustom: true,
    };

    setCustomTickets((prev) => [...prev, created]);
    setNewTitle('');
    setNewPromise('');
    setShowAddForm(false);
  };

  const handleDeleteTicket = (ticket: LoveTicket) => {
    if (ticket.isCustom) {
      setCustomTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    } else {
      setHiddenIds((prev) => (prev.includes(ticket.id) ? prev : [...prev, ticket.id]));
    }
    setRevealedIds((prev) => prev.filter((x) => x !== ticket.id));
    setClaimedIds((prev) => prev.filter((x) => x !== ticket.id));
  };

  const handleRestoreDefaults = () => {
    setHiddenIds([]);
    setRevealedIds([]);
    setClaimedIds([]);
    setProgressById({});
    setResetTokens((prev) => {
      const updated: Record<string, number> = { ...prev };
      starterTickets.forEach((t) => {
        updated[t.id] = (updated[t.id] || 0) + 1;
      });
      return updated;
    });
  };

  const revealedCount = tickets.filter((t) => revealedIds.includes(t.id)).length;
  const claimedCount = tickets.filter((t) => claimedIds.includes(t.id)).length;

  return (
    <section
      id="love-tickets-stage"
      aria-labelledby="love-tickets-heading"
      className="relative mx-auto max-w-5xl px-4 py-20 sm:px-8 sm:py-24"
    >
      {/* Unique Dusty Rose & Sugar Pearl Tulips */}
      <UniquePageTulips
        theme="tickets"
        className="pointer-events-none absolute top-8 left-1 hidden h-32 w-32 opacity-80 sm:block"
      />
      <UniquePageTulips
        theme="tickets"
        flip
        className="pointer-events-none absolute top-8 right-1 hidden h-32 w-32 opacity-80 sm:block"
      />

      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <EditorialDividerHeading
          eyebrow={birthdayConfig.loveTickets.eyebrow}
          title={birthdayConfig.loveTickets.title}
          subtitle={birthdayConfig.loveTickets.subtitle}
          headingId="love-tickets-heading"
        />

        {/* Live Scratch & Claim Counters + Controls */}
        <div className="-mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#E9A9BC]/70 bg-[#FFF9F5] px-4 py-1.5 text-xs font-semibold text-[#795C59] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#B94763]" />
            {revealedCount} / {tickets.length} scratched open
          </span>
          <span className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#E9A9BC]/70 bg-[#FCE8EF] px-4 py-1.5 text-xs font-semibold text-[#B94763] shadow-xs">
            <Heart className="h-3.5 w-3.5 fill-[#B94763] text-[#B94763]" />
            {claimedCount} claimed
          </span>
          <button
            type="button"
            onClick={() => setShowAddForm((s) => !s)}
            className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#B94763]/40 bg-[#FFF9F5] px-4 py-1.5 text-xs font-semibold text-[#B94763] shadow-xs transition hover:bg-[#FCE8EF]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add a Wish Pass
          </button>
          {(hiddenIds.length > 0 || revealedCount > 0) && (
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="font-ui inline-flex items-center gap-1 rounded-full border border-[#E9A9BC]/60 bg-[#FFF9F5] px-3.5 py-1.5 text-xs font-semibold text-[#795C59] transition hover:border-[#B94763] hover:text-[#B94763]"
              title="Re-foil and restore all starter passes"
            >
              <RotateCcw className="h-3 w-3" />
              Re-foil All
            </button>
          )}
        </div>
      </div>

      {/* Add Custom Love Pass Composer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            onSubmit={handleAddTicket}
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            className="mx-auto mt-6 max-w-xl overflow-hidden"
          >
            <div className="scrapbook-shadow rounded-3xl border border-[#E9A9BC]/70 bg-[#FFF9F5] p-5">
              <p className="font-hand text-2xl font-semibold text-[#B94763]">
                Make a new pass for {birthdayConfig.senderName} to fulfil ♡
              </p>
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Pass title (e.g. Midnight Ice Cream Run)"
                  maxLength={64}
                  required
                  className="font-body w-full rounded-xl border border-[#E9A9BC]/60 bg-white px-4 py-2 text-sm text-[#4C3634] placeholder:text-[#795C59]/50 focus:border-[#B94763] focus:outline-none"
                />
                <input
                  type="text"
                  value={newPromise}
                  onChange={(e) => setNewPromise(e.target.value)}
                  placeholder="Little note or rule (optional)"
                  maxLength={120}
                  className="font-body w-full rounded-xl border border-[#E9A9BC]/60 bg-white px-4 py-2 text-sm text-[#4C3634] placeholder:text-[#795C59]/50 focus:border-[#B94763] focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="font-ui text-[11px] font-semibold text-[#795C59]">
                      Ticket tint:
                    </span>
                    {(['blush', 'lavender', 'cream', 'peach'] as TicketPalette[]).map(
                      (pal) => (
                        <button
                          key={pal}
                          type="button"
                          onClick={() => setNewPalette(pal)}
                          aria-label={`Use ${pal} palette`}
                          className={`h-6 w-6 rounded-full border transition ${
                            pal === 'blush'
                              ? 'bg-[#F8D7E3]'
                              : pal === 'lavender'
                              ? 'bg-[#E8DDF4]'
                              : pal === 'cream'
                              ? 'bg-[#FAE9DC]'
                              : 'bg-[#F9D5C6]'
                          } ${
                            newPalette === pal
                              ? 'scale-110 border-[#B94763] ring-2 ring-[#E9A9BC]'
                              : 'border-[#E9A9BC]/60'
                          }`}
                        />
                      )
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="font-ui rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#795C59] hover:text-[#B94763]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#B94763] px-5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#a13a54]"
                    >
                      <Ticket className="h-3.5 w-3.5" />
                      Mint Pass ♡
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Ticket Grid */}
      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
        {tickets.map((ticket, idx) => {
          const style = PALETTE_STYLES[ticket.palette];
          const isRevealed = revealedIds.includes(ticket.id);
          const isClaimed = claimedIds.includes(ticket.id);
          const pct = progressById[ticket.id] || 0;
          const justPopped = justPoppedId === ticket.id;

          return (
            <motion.div
              key={ticket.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
              className="group relative"
            >
              {/* Subtle corner washi tape or ribbon */}
              {idx % 2 === 0 ? (
                <WashiTape
                  variant={ticket.palette === 'lavender' ? 'lavender' : 'blush'}
                  className="-top-2.5 left-8 -rotate-3"
                />
              ) : (
                <div className="pointer-events-none absolute -top-3 right-8 z-20">
                  <RibbonBow
                    className="h-6 w-10 drop-shadow-xs"
                    color={ticket.palette === 'peach' ? '#E59BB0' : '#E9A9BC'}
                  />
                </div>
              )}

              {/* Ticket Body with Perforated Side Notches */}
              <div
                className={`scrapbook-shadow relative flex min-h-[210px] overflow-hidden rounded-2xl border ${style.border} ${style.cardBg}`}
              >
                {/* Semicircular Vintage Ticket Cutouts (Left & Right) */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 -left-3 z-20 h-6 w-6 -translate-y-1/2 rounded-full border-r ${style.border} ${style.notchBg}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 -right-3 z-20 h-6 w-6 -translate-y-1/2 rounded-full border-l ${style.border} ${style.notchBg}`}
                />

                {/* Left Perforated Ticket Stub */}
                <div
                  className={`flex w-20 shrink-0 flex-col items-center justify-between border-r-2 border-dashed ${style.border} ${style.stubBg} px-2 py-4 text-center sm:w-24`}
                >
                  <span className="font-ui text-[10px] font-bold tracking-[0.18em] text-[#795C59] uppercase">
                    {ticket.serial}
                  </span>
                  <div className="my-2 flex flex-col items-center gap-1">
                    <Ticket className="h-5 w-5 text-[#B94763]/75" />
                    <span className="font-hand text-base leading-none text-[#B94763]">
                      for {birthdayConfig.recipientNickname}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTicket(ticket)}
                    aria-label={`Remove ${ticket.title}`}
                    title="Remove pass"
                    className="rounded-full p-1 text-[#795C59]/45 transition hover:bg-white/70 hover:text-[#B94763]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Right Prize Area (Covered by Scratch Foil until revealed) */}
                <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
                  {/* Inner revealed coupon content */}
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`font-ui inline-flex items-center gap-1 rounded-full border border-[#E9A9BC]/50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${style.pillBg} ${style.pillText}`}
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        {ticket.tag}
                      </span>

                      {isRevealed && (
                        <button
                          type="button"
                          onClick={() => handleReFoil(ticket.id)}
                          className="font-ui inline-flex items-center gap-1 text-[10px] font-semibold text-[#795C59]/70 transition hover:text-[#B94763]"
                          title="Cover with foil again"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Re-foil
                        </button>
                      )}
                    </div>

                    <div className="my-2">
                      <h3 className="font-hand text-2xl leading-tight font-semibold text-[#4C3634] sm:text-3xl">
                        {ticket.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#795C59] sm:text-sm">
                        {ticket.promise}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleToggleClaim(ticket.id)}
                        className={`font-ui inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                          isClaimed
                            ? 'bg-[#B94763] text-white shadow-sm'
                            : 'border border-[#B94763]/45 bg-[#FFF9F5] text-[#B94763] hover:bg-[#FCE8EF]'
                        }`}
                      >
                        {isClaimed ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Claimed ♡
                          </>
                        ) : (
                          <>
                            <Heart className="h-3.5 w-3.5" />
                            Claim This Pass
                          </>
                        )}
                      </button>

                      <span className="font-hand text-base text-[#795C59]">
                        from {birthdayConfig.senderName}
                      </span>
                    </div>
                  </div>

                  {/* Rubber Wax-Stamp Mark When Claimed */}
                  <AnimatePresence>
                    {isRevealed && isClaimed && (
                      <motion.div
                        initial={{ scale: 1.8, opacity: 0, rotate: -18 }}
                        animate={{ scale: 1, opacity: 0.92, rotate: -10 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className="pointer-events-none absolute right-4 bottom-12 z-10 rounded-full border-2 border-dashed border-[#B94763]/75 bg-[#FFF9F5]/85 px-3 py-1 shadow-xs"
                      >
                        <p className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#B94763] uppercase">
                          Claimed ♡
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Celebratory Heart Burst Right On Scratch Reveal */}
                  <AnimatePresence>
                    {justPopped && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                      >
                        {[0, 1, 2, 3, 4, 5].map((i) => {
                          const angle = (i * 60 * Math.PI) / 180;
                          return (
                            <motion.span
                              key={i}
                              initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                              animate={{
                                x: Math.cos(angle) * 62,
                                y: Math.sin(angle) * 44,
                                scale: 1.15,
                                opacity: 0,
                              }}
                              transition={{ duration: 0.85, ease: 'easeOut' }}
                              className="absolute text-base text-[#B94763]"
                            >
                              {i % 2 === 0 ? '♡' : '✦'}
                            </motion.span>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Interactive Rose-Gold Scratch Foil */}
                  <AnimatePresence>
                    {!isRevealed && (
                      <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.04 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="absolute inset-2 z-20 overflow-hidden rounded-xl shadow-inner"
                      >
                        <ScratchFoilCanvas
                          ticketId={ticket.id}
                          resetToken={resetTokens[ticket.id] || 0}
                          onReveal={handleReveal}
                          onProgress={(nextPct) =>
                            setProgressById((prev) => ({
                              ...prev,
                              [ticket.id]: Math.max(prev[ticket.id] || 0, nextPct),
                            }))
                          }
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Subtle helper bar under unscratched foil (accessibility + progress) */}
              {!isRevealed && (
                <div className="mt-2 flex items-center justify-between px-3">
                  <span className="font-ui text-[11px] font-medium text-[#795C59]/80">
                    {pct > 0 ? `${Math.min(100, Math.round((pct / 42) * 100))}% scratched...` : 'Drag finger or mouse over the foil'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReveal(ticket.id)}
                    className="font-ui text-[11px] font-semibold text-[#B94763] underline decoration-dotted underline-offset-4 hover:text-[#963650]"
                  >
                    Quick reveal
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
