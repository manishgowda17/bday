import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { birthdayConfig } from './data/birthdayConfig';
import { FloatingPetals } from './components/FloatingPetals';
import {
  DesktopHeartCursor,
  ScrollProgressBar,
  VirtualHugButton,
} from './components/GlobalInteractions';
import { MusicPlayer, MusicPlayerHandle } from './components/MusicPlayer';
import { LaceScallopDivider, RippedPaperDivider } from './components/ScrapbookMotifs';
import {
  PageDotsNav,
  PageSectionMeta,
  ScrapbookPage,
  smoothScrollToSection,
} from './components/ScrapbookPage';
import { Stage0AccessGate } from './components/Stage0AccessGate';
import { Stage0BouquetGift } from './components/Stage0BouquetGift';
import { Stage1Welcome } from './components/Stage1Welcome';
import { Stage2Hero } from './components/Stage2Hero';
import { Stage3Memories } from './components/Stage3Memories';
import { ExperienceLittleJar } from './components/ExperienceLittleJar';
import { Experience6OpenWhen } from './components/Experience6OpenWhen';
import { Experience7VoiceMessage } from './components/Experience7VoiceMessage';
import { Experience8BucketList } from './components/Experience8BucketList';
import { ExperienceVisionBoard2027 } from './components/ExperienceVisionBoard2027';
import { ExperienceLoveTickets } from './components/ExperienceLoveTickets';
import { Experience9SecretRoom } from './components/Experience9SecretRoom';
import { Stage6Letter } from './components/Stage6Letter';
import { Stage7Surprise } from './components/Stage7Surprise';

const PAGE_SECTIONS: PageSectionMeta[] = [
  { id: 'hero-stage', label: 'Welcome' },
  { id: 'memories-stage', label: 'Memories' },
  { id: 'happy-jar-stage', label: 'Happy Jar' },
  { id: 'open-when-stage', label: 'Open When' },
  { id: 'voice-stage', label: 'Voice Note' },
  { id: 'bucket-list-stage', label: 'Bucket List' },
  { id: 'vision-board-stage', label: '2027 Vision' },
  { id: 'love-tickets-stage', label: 'Love Passes' },
  { id: 'secret-room-stage', label: 'Secret Page' },
  { id: 'letter-stage', label: 'Letter' },
  { id: 'surprise-stage', label: 'Cake & Wish' },
];

const NAV_LINKS = PAGE_SECTIONS.slice(1);
const AUTH_SESSION_KEY = 'little-world-auth-v1';

export const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [bouquetAccepted, setBouquetAccepted] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [hasEntered, setHasEntered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePageId, setActivePageId] = useState('hero-stage');
  const musicPlayerRef = useRef<MusicPlayerHandle | null>(null);
  const [reducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    document.title = birthdayConfig.siteTitle;
  }, []);

  // Track which scrapbook page is currently in view
  useEffect(() => {
    if (!hasEntered) return;

    const elements = PAGE_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActivePageId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEntered]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    smoothScrollToSection(id, reducedMotion);
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div
        className={`paper-texture relative min-h-screen text-[#4C3634] ${
          reducedMotion ? 'reduced-motion' : ''
        }`}
      >
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            <Stage0AccessGate
              key="experience-0-lock"
              onUnlock={() => {
                try {
                  window.sessionStorage.setItem(AUTH_SESSION_KEY, '1');
                } catch {
                  // Ignore storage errors
                }
                setBouquetAccepted(false);
                setIsAuthenticated(true);
              }}
            />
          ) : !bouquetAccepted ? (
            <Stage0BouquetGift
              key="experience-0-bouquet"
              reducedMotion={reducedMotion}
              onAccept={() => setBouquetAccepted(true)}
            />
          ) : !hasEntered ? (
            <Stage1Welcome
              key="experience-1"
              onBeforeOpen={() => {
                // Start Batiska synchronously inside the user's click gesture
                musicPlayerRef.current?.play();
              }}
              onOpen={() => {
                setHasEntered(true);
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              }}
            />
          ) : (
            <motion.div
              key="main-world"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <ScrollProgressBar />

              <DesktopHeartCursor disabled={reducedMotion} />
              {!reducedMotion && <FloatingPetals />}

              <PageDotsNav
                pages={PAGE_SECTIONS}
                activeId={activePageId}
                reducedMotion={reducedMotion}
              />

              {/* Responsive Scrapbook Navigation */}
              <nav
                aria-label="Scrapbook chapters"
                className="sticky top-2.5 z-30 mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 pt-2.5 sm:justify-center"
              >
                <div className="scrapbook-shadow flex w-full items-center justify-between rounded-full border border-[#E9A9BC]/60 bg-[#FFF9F5]/92 px-4 py-1.5 backdrop-blur-md lg:hidden">
                  <span className="font-hand text-xl font-semibold text-[#B94763]">
                    {birthdayConfig.siteTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen((o) => !o)}
                    aria-expanded={mobileMenuOpen}
                    aria-label="Toggle navigation menu"
                    className="rounded-full bg-[#FCE8EF] p-1.5 text-[#B94763]"
                  >
                    {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </button>
                </div>

                <div className="scrapbook-shadow hidden flex-wrap items-center justify-center gap-1 rounded-full border border-[#E9A9BC]/60 bg-[#FFF9F5]/92 px-3 py-1.5 backdrop-blur-md lg:flex">
                  {NAV_LINKS.map((link) => {
                    const isActive = activePageId === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => handleNavClick(e, link.id)}
                        className={`font-ui relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'text-[#B94763]'
                            : 'text-[#795C59] hover:text-[#B94763]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeNavPill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-full bg-[#FCE8EF] shadow-xs"
                          />
                        )}
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </nav>

              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="fixed inset-x-3 top-16 z-30 rounded-3xl border border-[#E9A9BC]/70 bg-[#FFF9F5]/98 p-4 shadow-xl backdrop-blur-md lg:hidden"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {NAV_LINKS.map((link) => (
                        <a
                          key={link.id}
                          href={`#${link.id}`}
                          onClick={(e) => handleNavClick(e, link.id)}
                          className="font-ui rounded-2xl bg-[#FCE8EF]/70 px-3 py-2 text-center text-xs font-semibold text-[#795C59] hover:bg-[#F8D7E3] hover:text-[#B94763]"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <main>
                <div id="hero-stage">
                  <Stage2Hero reducedMotion={reducedMotion} />
                </div>

                <LaceScallopDivider />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Stage3Memories />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="rgba(252, 232, 239, 0.45)" fillBottom="transparent" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <ExperienceLittleJar />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="transparent" fillBottom="rgba(252, 232, 239, 0.45)" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Experience6OpenWhen />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="rgba(252, 232, 239, 0.45)" fillBottom="transparent" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Experience7VoiceMessage
                    onPauseBackgroundMusic={() => musicPlayerRef.current?.pause()}
                  />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="transparent" fillBottom="rgba(252, 232, 239, 0.45)" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Experience8BucketList />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="transparent" fillBottom="rgba(250, 243, 236, 0.75)" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <ExperienceVisionBoard2027 />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="rgba(243, 238, 250, 0.55)" fillBottom="rgba(252, 232, 239, 0.35)" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <ExperienceLoveTickets />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="rgba(252, 232, 239, 0.35)" fillBottom="rgba(232, 221, 244, 0.35)" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Experience9SecretRoom />
                </ScrapbookPage>

                <RippedPaperDivider fillTop="rgba(232, 221, 244, 0.35)" fillBottom="transparent" />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Stage6Letter />
                </ScrapbookPage>

                <LaceScallopDivider />

                <ScrapbookPage reducedMotion={reducedMotion}>
                  <Stage7Surprise
                    reducedMotion={reducedMotion}
                    onPauseBackgroundMusic={() => musicPlayerRef.current?.pause()}
                  />
                </ScrapbookPage>
              </main>

              <footer className="border-t border-[#E9A9BC]/45 bg-[#E8DDF4]/55 px-5 pt-8 pb-20 text-center sm:pb-10">
                <p className="font-hand flex items-center justify-center gap-1.5 text-xl text-[#795C59]">
                  Made with <Heart className="h-4 w-4 fill-[#B94763] text-[#B94763]" /> by{' '}
                  {birthdayConfig.senderName} for {birthdayConfig.recipientName}
                </p>
                <div className="mt-2 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setHasEntered(false)}
                    className="font-ui text-[11px] font-semibold tracking-wider text-[#795C59] uppercase underline decoration-dotted underline-offset-4 hover:text-[#B94763]"
                  >
                    Replay Secret Envelope
                  </button>
                  <span className="text-[#E9A9BC]" aria-hidden="true">•</span>
                  <button
                    type="button"
                    onClick={() => {
                      musicPlayerRef.current?.pause();
                      try {
                        window.sessionStorage.removeItem(AUTH_SESSION_KEY);
                      } catch {
                        // Ignore storage errors
                      }
                      setHasEntered(false);
                      setBouquetAccepted(false);
                      setIsAuthenticated(false);
                    }}
                    className="font-ui text-[11px] font-semibold tracking-wider text-[#795C59] uppercase underline decoration-dotted underline-offset-4 hover:text-[#B94763]"
                  >
                    Lock Website
                  </button>
                </div>
              </footer>

              <VirtualHugButton />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Keep MusicPlayer mounted outside AnimatePresence so Batiska plays smoothly on open */}
        <MusicPlayer ref={musicPlayerRef} visible={hasEntered} />
      </div>
    </MotionConfig>
  );
};

export default App;
