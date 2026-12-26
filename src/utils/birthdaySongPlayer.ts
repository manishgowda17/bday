/**
 * Plays your uploaded cute voiced Happy Birthday song after all 5 candles are blown out.
 *
 * Upload your audio clip to `public/assets/audio/happy-birthday.mp3`
 * (or update `grandFinale.songAudioSrc` in `src/data/birthdayConfig.ts`).
 */

export interface BirthdaySongHandle {
  stop: () => void;
}

export function playUploadedBirthdaySong(options: {
  audioSrc: string;
  onEnded?: () => void;
  onMissingFile?: () => void;
}): BirthdaySongHandle {
  const { audioSrc, onEnded, onMissingFile } = options;

  let stopped = false;
  let audioEl: HTMLAudioElement | null = null;

  const stopAll = (notifyEnd = false) => {
    if (stopped) return;
    stopped = true;

    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
      audioEl = null;
    }

    if (notifyEnd) {
      onEnded?.();
    }
  };

  if (!audioSrc.trim()) {
    onMissingFile?.();
    return { stop: () => stopAll(false) };
  }

  audioEl = new Audio(audioSrc);
  audioEl.volume = 0.92;

  audioEl.addEventListener('ended', () => {
    stopAll(true);
  });

  audioEl.addEventListener('error', () => {
    if (stopped) return;
    stopped = true;
    audioEl = null;
    onMissingFile?.();
  });

  audioEl.play().catch(() => {
    if (stopped) return;
    stopped = true;
    audioEl = null;
    onMissingFile?.();
  });

  return {
    stop: () => stopAll(false),
  };
}
