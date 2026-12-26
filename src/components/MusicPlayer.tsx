import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2 } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';

export interface MusicPlayerHandle {
  play: () => void;
  pause: () => void;
}

interface MusicPlayerProps {
  visible?: boolean;
}

/**
 * Floating background music player ("Batiska").
 * Exposes imperative `play()` / `pause()` so `App.tsx` can start Batiska
 * cleanly inside the user's "Open your surprise ♡" click gesture, and pause it
 * politely if the candle-blowout birthday song plays.
 */
export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  ({ visible = true }, ref) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [useFallbackSynth, setUseFallbackSynth] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const ctxRef = useRef<AudioContext | null>(null);
    const timerRef = useRef<number | null>(null);
    const noteIndexRef = useRef(0);

    const hasCustomTrack = Boolean(birthdayConfig.music.audioSrc.trim()) && !useFallbackSynth;

    const melody = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      392.0, 493.88, 587.33, 698.46, 587.33, 493.88,
      329.63, 440.0, 523.25, 659.25, 587.33, 523.25,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    ];

    const stopSynth = () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (ctxRef.current && ctxRef.current.state === 'running') {
        ctxRef.current.suspend().catch(() => {});
      }
    };

    const playChimeNote = (ctx: AudioContext, freq: number) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    };

    const startSynth = () => {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }

      const triggerNote = () => {
        if (!ctxRef.current) return;
        const freq = melody[noteIndexRef.current % melody.length];
        playChimeNote(ctxRef.current, freq);
        noteIndexRef.current += 1;
      };

      triggerNote();
      if (timerRef.current === null) {
        timerRef.current = window.setInterval(triggerNote, 640);
      }
    };

    const startPlayback = async () => {
      if (hasCustomTrack && audioRef.current) {
        try {
          audioRef.current.volume = 0.65;
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setUseFallbackSynth(true);
          startSynth();
          setIsPlaying(true);
        }
        return;
      }

      startSynth();
      setIsPlaying(true);
    };

    const pausePlayback = () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
    };

    useImperativeHandle(ref, () => ({
      play: () => {
        void startPlayback();
      },
      pause: () => {
        pausePlayback();
      },
    }));

    useEffect(() => {
      return () => {
        stopSynth();
        if (audioRef.current) {
          audioRef.current.pause();
        }
        if (ctxRef.current) {
          ctxRef.current.close().catch(() => {});
        }
      };
    }, []);

    const togglePlayback = () => {
      if (isPlaying) {
        pausePlayback();
      } else {
        void startPlayback();
      }
    };

    return (
      <div className={visible ? 'fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6' : 'sr-only'}>
        {Boolean(birthdayConfig.music.audioSrc.trim()) && (
          <audio
            ref={audioRef}
            src={birthdayConfig.music.audioSrc}
            loop
            preload="auto"
            onError={() => setUseFallbackSynth(true)}
          />
        )}

        {visible && (
          <motion.button
            type="button"
            onClick={togglePlayback}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className="scrapbook-shadow flex items-center gap-2.5 rounded-full border border-[#E9A9BC]/70 bg-[#FFF9F5]/95 py-2 pr-4 pl-2.5 text-left backdrop-blur-md transition-colors hover:bg-[#FCE8EF]"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full text-[#FFF9F5] transition-colors ${
                isPlaying ? 'bg-[#B94763]' : 'bg-[#E9A9BC]'
              }`}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
            </span>

            <span className="hidden sm:block">
              <span className="font-ui flex items-center gap-1.5 text-xs font-semibold text-[#4C3634]">
                <Music className="h-3 w-3 text-[#B94763]" />
                {birthdayConfig.music.trackTitle}
              </span>
              <span className="font-ui block text-[11px] text-[#795C59]">
                {isPlaying ? 'Playing softly…' : birthdayConfig.music.subtitle}
              </span>
            </span>

            {isPlaying && (
              <Volume2 className="hidden h-3.5 w-3.5 animate-pulse text-[#B94763] sm:block" />
            )}
          </motion.button>
        )}
      </div>
    );
  }
);

MusicPlayer.displayName = 'MusicPlayer';
