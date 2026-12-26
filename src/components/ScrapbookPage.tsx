import React from 'react';
import { motion } from 'framer-motion';

export interface PageSectionMeta {
  id: string;
  label: string;
}

/**
 * Silky eased scroll between scrapbook pages.
 * Respects reduced-motion preference automatically.
 */
export function smoothScrollToSection(sectionId: string, reducedMotion = false): void {
  const cleanId = sectionId.replace(/^#/, '');
  const target = document.getElementById(cleanId);
  if (!target) return;

  if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }

  const startY = window.scrollY;
  const targetY = target.getBoundingClientRect().top + window.scrollY - 56;
  const distance = targetY - startY;
  const duration = Math.min(1050, Math.max(550, Math.abs(distance) * 0.45));
  let startTime: number | null = null;

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

interface ScrapbookPageProps {
  children: React.ReactNode;
  reducedMotion?: boolean;
}

/**
 * Wraps each major scrapbook section so it glides smoothly into view
 * like turning onto a fresh page of a diary.
 */
export const ScrapbookPage: React.FC<ScrapbookPageProps> = ({
  children,
  reducedMotion = false,
}) => {
  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 38, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

interface PageDotsNavProps {
  pages: PageSectionMeta[];
  activeId: string;
  reducedMotion: boolean;
}

/**
 * Subtle right-side scrapbook page indicator on larger screens
 * for effortless chapter-to-chapter gliding.
 */
export const PageDotsNav: React.FC<PageDotsNavProps> = ({
  pages,
  activeId,
  reducedMotion,
}) => (
  <aside
    aria-label="Quick page jumper"
    className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
  >
    {pages.map((page) => {
      const isActive = activeId === page.id;
      return (
        <button
          key={page.id}
          type="button"
          onClick={() => smoothScrollToSection(page.id, reducedMotion)}
          aria-label={`Jump to ${page.label}`}
          aria-current={isActive ? 'location' : undefined}
          className="group flex items-center gap-2 focus:outline-none"
        >
          <span
            className={`font-ui rounded-full bg-[#FFF9F5]/95 px-2.5 py-0.5 text-[11px] font-semibold shadow-xs transition-all ${
              isActive
                ? 'translate-x-0 text-[#B94763] opacity-100'
                : 'translate-x-2 text-[#795C59] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
            }`}
          >
            {page.label}
          </span>
          <span
            className={`block rounded-full border transition-all duration-300 ${
              isActive
                ? 'h-3.5 w-3.5 border-[#B94763] bg-[#B94763] shadow-xs'
                : 'h-2.5 w-2.5 border-[#E9A9BC] bg-[#FFF9F5] group-hover:scale-125 group-hover:bg-[#F8D7E3]'
            }`}
          />
        </button>
      );
    })}
  </aside>
);
