import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { shouldShowScrollToTop } from '../utils/portfolioLogic';

interface ScrollToTopButtonProps {
  heroId?: string;
  hidden?: boolean;
}

export function ScrollToTopButton({
  heroId = 'home',
  hidden = false
}: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById(heroId);
    if (!heroEl) return;

    const updateVisibility = () => {
      const rect = heroEl.getBoundingClientRect();
      setVisible(shouldShowScrollToTop(rect.bottom, 64));
    };

    updateVisibility();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(!entry.isIntersecting && shouldShowScrollToTop(entry.boundingClientRect.bottom, 64));
      },
      { rootMargin: '-64px 0px 0px 0px', threshold: 0 }
    );

    observer.observe(heroEl);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [heroId]);

  const handleScrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  };

  const isShown = visible && !hidden;

  if (!isShown) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      data-testid="scroll-to-top-button"
      className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-900 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:right-8 sm:bottom-8"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
