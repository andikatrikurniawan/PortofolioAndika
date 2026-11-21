import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface ProfileAvatarProps {
  src?: string;
  alt: string;
  initials?: string;
  className?: string;
  initialsClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ProfileAvatar({
  src = PROFILE_DATA.photoUrl,
  alt,
  initials = PROFILE_DATA.initials,
  className = 'h-16 w-16 rounded-xl border border-slate-200 dark:border-slate-700',
  initialsClassName = 'text-lg',
  loading = 'eager'
}: ProfileAvatarProps) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <div
        aria-label={alt}
        className={`flex items-center justify-center bg-sky-500/10 font-display font-bold text-sky-600 dark:text-sky-400 shrink-0 ${className} ${initialsClassName}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

interface ProfilePhotoModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProfilePhotoModal({ open, onClose }: ProfilePhotoModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-photo-modal-title"
      data-testid="profile-photo-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <h2
              id="profile-photo-modal-title"
              className="font-display text-base font-bold text-slate-900 dark:text-white"
            >
              Foto Profil
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PROFILE_DATA.name} · {PROFILE_DATA.institution}
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup foto profil"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-slate-100 p-5 dark:bg-[#0B1120]">
          {imgError ? (
            <div className="flex aspect-[3/4] w-full items-center justify-center rounded-xl border border-slate-200 bg-sky-500/10 font-display text-4xl font-bold text-sky-600 dark:border-slate-800 dark:text-sky-400">
              {PROFILE_DATA.initials}
            </div>
          ) : (
            <div className="mx-auto aspect-[3/4] max-h-[62vh] overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800">
              <img
                src={PROFILE_DATA.photoUrl}
                alt={`Foto profil resmi ${PROFILE_DATA.name}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {PROFILE_DATA.name}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {PROFILE_DATA.headline}
            </p>
          </div>
          <a
            href={PROFILE_DATA.photoUrl}
            download="PasPhoto_Andika_Tri_Kurniawan.jpeg"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh Foto</span>
          </a>
        </div>
      </div>
    </div>
  );
}
