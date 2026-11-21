import { useEffect, useState } from 'react';
import { calculateScrollProgress } from '../utils/portfolioLogic';

interface ReadingProgressBarProps {
  hidden?: boolean;
}

export function ReadingProgressBar({ hidden = false }: ReadingProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const next = calculateScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setProgress(next);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  if (hidden) {
    return null;
  }

  return (
    <div
      role="progressbar"
      aria-label="Progres membaca halaman"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      data-testid="reading-progress-bar"
      className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px] bg-slate-200/40 dark:bg-slate-800/60"
    >
      <div
        className="h-full w-full origin-left bg-sky-600 transition-transform duration-75 ease-out dark:bg-sky-400"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
