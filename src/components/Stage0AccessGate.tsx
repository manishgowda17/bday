import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, KeyRound, Lock, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { FloralSprig, RibbonBow, WaxSeal } from './ScrapbookMotifs';
import { UniquePageTulips } from './TulipMotifs';

interface Stage0AccessGateProps {
  onUnlock: () => void;
}

/**
 * Playful client-side entrance gate before the secret envelope.
 * Note: Client-side password checks in static sites deter casual visitors
 * but are not equivalent to server-side authentication.
 */
export const Stage0AccessGate: React.FC<Stage0AccessGateProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = password.trim();

    if (!entered) {
      setErrorMsg('Please enter the secret password ♡');
      setShakeKey((k) => k + 1);
      return;
    }

    if (entered === birthdayConfig.accessGate.passcode) {
      setErrorMsg('');
      onUnlock();
    } else {
      setErrorMsg('Incorrect password — this little world is only for umm ♡');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <motion.section
      key="access-gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="paper-texture relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-12"
      aria-label="Private Access Lock"
    >
      <FloralSprig className="pointer-events-none absolute top-4 left-2 w-24 opacity-60 sm:top-8 sm:left-8 sm:w-32" />
      <FloralSprig
        flip
        className="pointer-events-none absolute right-2 bottom-4 w-24 opacity-60 sm:right-8 sm:bottom-8 sm:w-32"
      />
      <UniquePageTulips
        theme="welcome"
        className="pointer-events-none absolute bottom-4 left-2 w-24 opacity-80 sm:bottom-8 sm:left-10 sm:w-32"
      />
      <UniquePageTulips
        theme="welcome"
        flip
        className="pointer-events-none absolute top-6 right-2 w-24 opacity-80 sm:top-10 sm:right-10 sm:w-32"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D7E3]/70 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="scrapbook-shadow stationery-border relative z-10 w-full max-w-md rounded-[2rem] border border-[#E9A9BC]/70 bg-[#FFF9F5]/95 px-6 pt-11 pb-9 text-center sm:px-9"
      >
        <RibbonBow
          className="absolute -top-5 left-1/2 h-9 w-12 -translate-x-1/2"
          color="#E9A9BC"
        />

        <span className="font-ui mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E9A9BC]/60 bg-[#FCE8EF]/70 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#B94763] uppercase">
          <Sparkles className="h-3 w-3" />
          {birthdayConfig.accessGate.eyebrow}
        </span>

        <motion.div
          key={shakeKey}
          animate={shakeKey > 0 ? { x: [-8, 8, -6, 6, 0] } : {}}
          transition={{ duration: 0.35 }}
        >
          <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
            <WaxSeal monogram="♡" size="lg" />
            <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#E9A9BC] bg-[#FFF9F5] text-[#B94763] shadow-xs">
              <Lock className="h-3.5 w-3.5" />
            </span>
          </div>

          <h1 className="font-display mb-2 text-3xl font-semibold text-[#4C3634] sm:text-4xl">
            {birthdayConfig.accessGate.title}
          </h1>
          <p className="font-hand mb-6 text-xl text-[#795C59] sm:text-2xl">
            {birthdayConfig.accessGate.subtitle}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#B94763]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter secret password..."
                autoComplete="off"
                aria-label="Website access password"
                className="font-ui w-full rounded-full border border-[#E9A9BC] bg-[#FFFDFB] py-3 pr-11 pl-11 text-sm text-[#4C3634] placeholder:text-[#795C59]/60 focus:border-[#B94763] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-[#795C59] hover:text-[#B94763]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {errorMsg && (
              <p role="alert" className="font-ui text-center text-xs font-semibold text-[#B94763]">
                {errorMsg}
              </p>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="font-ui w-full rounded-full bg-[#B94763] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#FFF9F5] shadow-[0_10px_24px_-6px_rgba(185,71,99,0.45)] transition-colors hover:bg-[#9D3751]"
            >
              {birthdayConfig.accessGate.buttonLabel}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};
