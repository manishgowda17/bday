import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { CrackerBurst, launchCrackerShow } from './CelebrationEffects';
import { FloralSprig, RibbonBow, SparkleDoodle, WashiTape } from './ScrapbookMotifs';
import { smoothScrollToSection } from './ScrapbookPage';
import { GrandTulipBouquet } from './TulipMotifs';

interface CountdownState {
  isBirthdayTodayOrPassed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getISTCountdown(targetISO: string): CountdownState {
  const now = new Date();
  const target = new Date(targetISO);
  const diff = target.getTime() - now.getTime();

  const istDateStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: birthdayConfig.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

  if (istDateStr === '2027-01-05' || diff <= 0) {
    return {
      isBirthdayTodayOrPassed: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isBirthdayTodayOrPassed: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

const ENTRANCE_CRACKERS = [
  { top: '8%', left: '6%', color: '#E7B978', accent: '#B94763', delay: 0.05, size: 108 },
  { top: '10%', right: '7%', color: '#B94763', accent: '#F8D7E3', delay: 0.25, size: 112 },
  { top: '34%', left: '4%', color: '#C9B2E6', accent: '#E7B978', delay: 0.55, size: 92 },
  { top: '32%', right: '5%', color: '#E9A9BC', accent: '#FFF9F5', delay: 0.75, size: 96 },
];

export const Stage2Hero: React.FC<{ reducedMotion?: boolean }> = ({
  reducedMotion = false,
}) => {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getISTCountdown(birthdayConfig.birthdayDateISO)
  );
  const osReducedMotion = useReducedMotion();
  const isReduced = reducedMotion || Boolean(osReducedMotion);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getISTCountdown(birthdayConfig.birthdayDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Burst crackers once right after entering the Happy Birthday landing page
  useEffect(() => {
    if (isReduced) return;

    const schedule = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(fn, delayMs);
      timeoutsRef.current.push(id);
    };

    const startId = window.setTimeout(() => {
      launchCrackerShow('welcome', schedule);
    }, 180);
    timeoutsRef.current.push(startId);

    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, [isReduced]);

  const handleBouquetSparkle = () => {
    if (isReduced) return;
    confetti({
      particleCount: 36,
      spread: 70,
      startVelocity: 28,
      shapes: ['star', 'circle'],
      origin: { x: 0.7, y: 0.5 },
      colors: ['#F8D7E3', '#B94763', '#C9B2E6', '#FBE08E', '#FFF9F5'],
      disableForReducedMotion: true,
    });
  };

  const scrollToMemories = () => {
    smoothScrollToSection('memories-stage', isReduced);
  };

  const countdownUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <header className="relative flex min-h-[94vh] flex-col items-center justify-center overflow-hidden px-5 pt-16 pb-16 sm:px-8">
      {/* Decorative soft background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#F8D7E3]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 h-96 w-96 rounded-full bg-[#E8DDF4]/85 blur-3xl"
      />

      {/* One-time entrance starburst crackers */}
      {!isReduced && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {ENTRANCE_CRACKERS.map((fw, idx) => (
            <div
              key={idx}
              style={{ top: fw.top, left: fw.left, right: fw.right }}
              className="absolute"
            >
              <CrackerBurst
                color={fw.color}
                accent={fw.accent}
                size={fw.size}
                delay={fw.delay}
                repeat={false}
              />
            </div>
          ))}
        </div>
      )}

      {/* Corner florals */}
      <FloralSprig className="pointer-events-none absolute top-6 left-0 w-24 opacity-70 sm:left-8 sm:w-36" />
      <FloralSprig
        flip
        className="pointer-events-none absolute top-6 right-0 w-24 opacity-70 sm:right-8 sm:w-36"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Happy Birthday Greeting + Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="relative mb-4 inline-block px-5 py-1.5"
          >
            <WashiTape
              variant="blush"
              className="absolute -top-2 -left-4 -rotate-12 opacity-80"
            />
            <WashiTape
              variant="lavender"
              className="absolute -right-4 -bottom-1 rotate-12 opacity-80"
            />
            <p className="font-hand text-3xl font-semibold text-[#B94763] sm:text-4xl">
              {birthdayConfig.hero.badge}
            </p>
          </motion.div>

          <h1 className="font-display mb-4 text-4xl leading-[1.08] font-semibold tracking-tight text-[#4C3634] sm:text-6xl xl:text-7xl">
            {birthdayConfig.hero.heading}
          </h1>

          <p className="font-body mb-8 max-w-xl text-base leading-relaxed text-[#795C59] sm:text-lg">
            {birthdayConfig.hero.subtitle}
          </p>

          {/* Live Countdown Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.75 }}
            className="scrapbook-shadow stationery-border relative mb-8 w-full max-w-xl rounded-3xl border border-[#E9A9BC]/55 bg-[#FFF9F5]/94 px-5 py-6 sm:px-8 sm:py-7"
          >
            <RibbonBow className="absolute -top-5 left-1/2 h-9 w-12 -translate-x-1/2" color="#E9A9BC" />
            <SparkleDoodle className="absolute top-4 right-5 h-5 w-5 opacity-70" />
            <SparkleDoodle className="absolute bottom-4 left-5 h-4 w-4 opacity-60" />

            {countdown.isBirthdayTodayOrPassed ? (
              <div className="py-2 text-center">
                <p className="font-display mb-2 text-2xl font-semibold text-[#B94763] sm:text-3xl">
                  {birthdayConfig.hero.birthdayCelebrationTitle}
                </p>
                <p className="font-body text-sm leading-relaxed text-[#795C59] sm:text-base">
                  {birthdayConfig.hero.birthdayCelebrationMessage}
                </p>
              </div>
            ) : (
              <div className="text-center">
                <p className="font-hand mb-4 text-xl text-[#795C59] sm:text-2xl">
                  {birthdayConfig.hero.countdownHeading}
                </p>
                <div
                  className="grid grid-cols-4 gap-2.5 sm:gap-4"
                  role="timer"
                  aria-label="Countdown to January 5, 2027"
                >
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="relative flex flex-col items-center overflow-hidden rounded-2xl border border-[#E9A9BC]/50 bg-gradient-to-b from-[#FFF9F5] via-[#FFF4F8] to-[#FCE8EF] px-2 py-3 shadow-xs sm:py-4"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-2 top-1/2 h-px bg-[#E9A9BC]/30"
                      />
                      <span className="font-display relative z-10 text-2xl font-bold text-[#B94763] tabular-nums sm:text-4xl">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="font-ui relative z-10 mt-1 text-[11px] font-semibold tracking-wider text-[#795C59] uppercase">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="font-ui mt-3 text-[11px] tracking-wider text-[#795C59] uppercase">
                  {birthdayConfig.birthdayDisplayDate}
                </p>
              </div>
            )}
          </motion.div>

          <motion.button
            type="button"
            onClick={scrollToMemories}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="font-ui inline-flex items-center gap-2.5 rounded-full border border-[#E9A9BC]/40 bg-[#B94763] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#FFF9F5] shadow-[0_12px_28px_-8px_rgba(185,71,99,0.5)] transition-colors hover:bg-[#9D3751] sm:text-base"
          >
            <Heart className="h-4 w-4 fill-current" />
            <span>{birthdayConfig.hero.ctaLabel}</span>
          </motion.button>
        </motion.div>

        {/* Right: Arched Pinterest Boutique Tulip Bouquet Keepsake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[#F8D7E3]/70 blur-2xl"
          />
          <div className="scrapbook-shadow stationery-border relative rounded-t-[13rem] rounded-b-[2rem] border border-[#E9A9BC]/65 bg-gradient-to-b from-[#FFF9F5]/95 to-[#FCE8EF]/65 px-5 pt-9 pb-5">
            <WashiTape
              variant="cream"
              className="absolute top-5 left-4 -rotate-12"
            />
            <WashiTape
              variant="blush"
              className="absolute top-5 right-4 rotate-12"
            />
            <GrandTulipBouquet
              recipientName={birthdayConfig.recipientName}
              onShake={handleBouquetSparkle}
            />
          </div>
        </motion.div>
      </div>
    </header>
  );
};
