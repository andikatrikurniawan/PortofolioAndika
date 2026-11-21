import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

export function SplashScreen({ visible, onComplete }: SplashScreenProps) {
  useEffect(() => {
    if (!visible) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(onComplete, prefersReduced ? 50 : 850);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Layar pembuka portofolio Andika Tri Kurniawan"
      data-testid="splash-screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1120] px-6 text-slate-100 transition-opacity duration-300"
    >
      <div className="w-full max-w-md border border-slate-800 bg-[#111827] p-8 rounded-2xl text-center">
        <ProfileAvatar
          alt={`Foto profil ${PROFILE_DATA.name}`}
          className="mx-auto mb-5 h-16 w-16 rounded-2xl border border-slate-700"
        />
        <h1 className="font-display text-2xl font-bold tracking-tight text-white">
          {PROFILE_DATA.name}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {PROFILE_DATA.headline}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {PROFILE_DATA.institution} · {PROFILE_DATA.program}
        </p>

        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-full origin-left bg-sky-500 transition-transform duration-700 ease-out" />
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-sky-400 transition-colors hover:bg-slate-800 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
        >
          <span>Lewati ke Beranda</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
