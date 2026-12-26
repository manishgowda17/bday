import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, Pause, Play, Volume2 } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { EditorialDividerHeading, WashiTape } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

const DEMO_DURATION = 18;

interface Experience7VoiceMessageProps {
  onPauseBackgroundMusic?: () => void;
}

export const Experience7VoiceMessage: React.FC<Experience7VoiceMessageProps> = ({
  onPauseBackgroundMusic,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const demoTimerRef = useRef<number | null>(null);
  const demoCtxRef = useRef<AudioContext | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasAudioError, setHasAudioError] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [bars, setBars] = useState<number[]>([28, 52, 40, 74, 48, 86, 60, 42, 78, 54, 68, 36]);

  // Animate visualizer gently while playing
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setBars((prev) =>
        prev.map((_, idx) => 24 + Math.round(Math.abs(Math.sin(Date.now() / 220 + idx * 0.7)) * 68))
      );
    }, 140);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const stopDemo = () => {
    if (demoTimerRef.current !== null) {
      window.clearInterval(demoTimerRef.current);
      demoTimerRef.current = null;
    }
    if (demoCtxRef.current && demoCtxRef.current.state === 'running') {
      demoCtxRef.current.suspend().catch(() => {});
    }
  };

  useEffect(() => {
    return () => {
      stopDemo();
      if (demoCtxRef.current) {
        demoCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playDemoNote = (step: number) => {
    const notes = [392.0, 493.88, 587.33, 659.25, 587.33, 493.88];
    if (!demoCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      demoCtxRef.current = new AudioCtx();
    }
    if (demoCtxRef.current.state === 'suspended') {
      demoCtxRef.current.resume().catch(() => {});
    }
    const ctx = demoCtxRef.current;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(notes[step % notes.length], now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.75);
  };

  const togglePlay = async () => {
    if (hasAudioError || demoMode) {
      if (isPlaying) {
        stopDemo();
        setIsPlaying(false);
      } else {
        setDemoMode(true);
        setDuration(DEMO_DURATION);
        setIsPlaying(true);
        let step = 0;
        playDemoNote(step);
        demoTimerRef.current = window.setInterval(() => {
          step += 1;
          if (step % 2 === 0) playDemoNote(step);
          setCurrentTime((prev) => {
            if (prev + 0.5 >= DEMO_DURATION) {
              stopDemo();
              setIsPlaying(false);
              return 0;
            }
            return prev + 0.5;
          });
        }, 500);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      onPauseBackgroundMusic?.();
      try {
        await audio.play();
        setHasAudioError(false);
        setIsPlaying(true);
      } catch {
        setHasAudioError(true);
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = Number(e.target.value);
    setCurrentTime(nextVal);
    if (!demoMode && !hasAudioError && audioRef.current) {
      audioRef.current.currentTime = nextVal;
    }
  };

  const effectiveDuration = demoMode || hasAudioError ? DEMO_DURATION : duration;
  const progressPercent =
    effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;

  return (
    <section
      id="voice-stage"
      className="relative overflow-hidden bg-[#FCE8EF]/45 px-5 py-20 sm:px-8 sm:py-24"
      aria-labelledby="voice-heading"
    >
      {/* Coral-Rose & Dusty Mauve leaning tulips */}
      <UniquePageTulips
        theme="voice"
        className="pointer-events-none absolute top-6 left-2 w-24 opacity-85 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="voice"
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
            eyebrow={birthdayConfig.voiceMessage.eyebrow}
            title={birthdayConfig.voiceMessage.heading}
            subtitle={birthdayConfig.voiceMessage.subtitle}
            headingId="voice-heading"
          />
        </motion.div>

        {/* Hidden HTML Audio Element (never autoplays) */}
        <audio
          ref={audioRef}
          src={birthdayConfig.voiceMessage.audioSrc}
          preload="auto"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
            setHasAudioError(false);
          }}
          onDurationChange={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
          onError={() => {
            setHasAudioError(true);
            setDuration(DEMO_DURATION);
          }}
        />

        {/* Retro Cassette Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="scrapbook-shadow stationery-border relative mx-auto max-w-xl rounded-[2rem] border border-[#E9A9BC]/70 bg-[#FFF9F5] p-6 sm:p-8"
        >
          <WashiTape variant="lavender" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1" />

          {/* Cassette Shell */}
          <div className="relative rounded-2xl border-2 border-[#E9A9BC] bg-gradient-to-b from-[#FCE8EF] to-[#F8D7E3] p-5 shadow-inner">
            {/* Corner screws */}
            <span className="absolute top-2.5 left-2.5 h-2.5 w-2.5 rounded-full bg-[#E9A9BC]" aria-hidden="true" />
            <span className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full bg-[#E9A9BC]" aria-hidden="true" />
            <span className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5 rounded-full bg-[#E9A9BC]" aria-hidden="true" />
            <span className="absolute right-2.5 bottom-2.5 h-2.5 w-2.5 rounded-full bg-[#E9A9BC]" aria-hidden="true" />

            {/* Sticker Label on Cassette */}
            <div className="rounded-xl border border-[#E9A9BC]/70 bg-[#FFF9F5] px-4 py-3">
              <div className="mb-3 flex items-center justify-between border-b border-dashed border-[#E9A9BC]/60 pb-2">
                <span className="font-hand text-xl font-semibold text-[#B94763]">
                  {birthdayConfig.voiceMessage.tapeLabel}
                </span>
                <Headphones className="h-4 w-4 text-[#B94763]" />
              </div>

              {/* Reels & Magnetic Tape Window */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#795C59]/30 bg-gradient-to-b from-[#4C3634] to-[#3B2827] px-5 py-3.5 shadow-inner">
                {/* Left Spoked Reel */}
                <svg
                  viewBox="0 0 48 48"
                  className={`h-12 w-12 shrink-0 ${isPlaying ? 'animate-reel-spin' : ''}`}
                  aria-hidden="true"
                >
                  <circle cx="24" cy="24" r="22" fill="#FFF9F5" stroke="#F8D7E3" strokeWidth="3" />
                  <circle cx="24" cy="24" r="8" fill="#B94763" />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <rect
                      key={deg}
                      x="22.5"
                      y="6"
                      width="3"
                      height="9"
                      rx="1.5"
                      fill="#E9A9BC"
                      transform={`rotate(${deg} 24 24)`}
                    />
                  ))}
                </svg>

                {/* Audio Visualizer Bars */}
                <div
                  className="flex h-10 flex-1 items-center justify-center gap-1"
                  aria-hidden="true"
                >
                  {bars.map((height, i) => (
                    <span
                      key={i}
                      style={{ height: `${isPlaying ? height : 22}%` }}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#E9A9BC] to-[#FCE8EF] transition-all duration-150"
                    />
                  ))}
                </div>

                {/* Right Spoked Reel */}
                <svg
                  viewBox="0 0 48 48"
                  className={`h-12 w-12 shrink-0 ${isPlaying ? 'animate-reel-spin' : ''}`}
                  aria-hidden="true"
                >
                  <circle cx="24" cy="24" r="22" fill="#FFF9F5" stroke="#F8D7E3" strokeWidth="3" />
                  <circle cx="24" cy="24" r="8" fill="#B94763" />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <rect
                      key={deg}
                      x="22.5"
                      y="6"
                      width="3"
                      height="9"
                      rx="1.5"
                      fill="#E9A9BC"
                      transform={`rotate(${deg} 24 24)`}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>

          {/* Playback Controls & Scrub Bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#795C59] tabular-nums">
              <span className="font-ui">{formatTime(currentTime)}</span>
              <span className="font-ui flex items-center gap-1 text-[#B94763]">
                <Volume2 className="h-3.5 w-3.5" />
                {isPlaying
                  ? demoMode || hasAudioError
                    ? 'Playing preview melody…'
                    : 'Listening…'
                  : 'Ready to play'}
              </span>
              <span className="font-ui">{formatTime(effectiveDuration)}</span>
            </div>

            <div className="relative flex items-center">
              <input
                type="range"
                min={0}
                max={effectiveDuration || 100}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Audio playback progress"
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#F8D7E3] accent-[#B94763]"
                style={{
                  background: `linear-gradient(to right, #B94763 ${progressPercent}%, #F8D7E3 ${progressPercent}%)`,
                }}
              />
            </div>

            <div className="mt-5 flex flex-col items-center gap-3">
              <motion.button
                type="button"
                onClick={togglePlay}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-pressed={isPlaying}
                className="font-ui inline-flex items-center gap-2.5 rounded-full bg-[#B94763] px-7 py-3 text-sm font-semibold text-[#FFF9F5] shadow-md transition-colors hover:bg-[#9D3751]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" />
                    Pause Voice Message
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    {hasAudioError ? 'Preview Cassette Demo ♡' : 'Play Voice Message ♡'}
                  </>
                )}
              </motion.button>

              {hasAudioError && (
                <p className="font-ui max-w-md text-center text-[11px] leading-relaxed text-[#795C59]">
                  No recording uploaded yet — playing soft preview chime instead.{' '}
                  {birthdayConfig.voiceMessage.placeholderHint}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
