import { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { PROFILE_DATA, type CertificateItem } from '../data/portfolioData';

interface CertificateArtworkProps {
  certificate: CertificateItem;
  variant?: 'thumbnail' | 'sheet';
}

export function CertificateArtwork({
  certificate,
  variant = 'thumbnail'
}: CertificateArtworkProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [certificate.id, certificate.thumbnailUrl]);

  if (variant === 'thumbnail') {
    if (!imgError && certificate.thumbnailUrl) {
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700">
          <img
            src={certificate.thumbnailUrl}
            alt={`Gambar sertifikat ${certificate.title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={`Gambar sertifikat ${certificate.title}`}
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 text-slate-900 dark:border-slate-700 dark:bg-slate-950"
      >
        <div className="flex h-full w-full flex-col justify-between rounded-lg border border-sky-600/35 bg-slate-50/90 p-3 dark:border-sky-400/30 dark:bg-[#0F172A]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                Sertifikat Pelatihan
              </p>
              <p className="mt-0.5 truncate font-mono text-[9px] text-slate-500 dark:text-slate-400">
                {certificate.credentialCode}
              </p>
            </div>
            <Award className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
          </div>

          <div className="my-auto py-1">
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Diberikan kepada</p>
            <p className="font-display text-xs font-bold tracking-tight text-slate-900 dark:text-white">
              {PROFILE_DATA.name}
            </p>
            <p className="mt-1 line-clamp-2 font-display text-[11px] font-semibold leading-snug text-slate-700 dark:text-slate-200">
              {certificate.title}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-1.5 text-[9px] text-slate-500 dark:border-slate-700/80 dark:text-slate-400">
            <span className="truncate">{certificate.issuer}</span>
            <span className="font-mono tabular-nums shrink-0">{certificate.date}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="certificate-printable-sheet"
      aria-label={`Dokumen sertifikat ${certificate.title}`}
      className="mx-auto w-full max-w-3xl space-y-5 rounded-xl border border-slate-300 bg-white p-4 text-slate-900 shadow-sm sm:p-6"
    >
      {!imgError && certificate.thumbnailUrl ? (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
          <img
            src={certificate.thumbnailUrl}
            alt={`Sertifikat resmi ${certificate.title} — ${PROFILE_DATA.name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-auto w-full object-contain"
          />
        </div>
      ) : (
        <div className="rounded-lg border-2 border-slate-900 p-6 text-center">
          <p className="font-mono text-xs text-sky-700">{certificate.credentialCode}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
            {certificate.title}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{PROFILE_DATA.name}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 text-xs sm:grid-cols-3">
        <div>
          <p className="text-slate-500">Penyelenggara</p>
          <p className="mt-0.5 font-semibold text-slate-900">{certificate.issuer}</p>
        </div>
        <div>
          <p className="text-slate-500">Tanggal Terbit & Status</p>
          <p className="mt-0.5 font-semibold text-slate-900">
            {certificate.date} · {certificate.credentialStatus}
          </p>
        </div>
        <div>
          <p className="text-slate-500">ID Kredensial</p>
          <p className="mt-0.5 break-all font-mono font-semibold text-sky-700">
            {certificate.credentialCode}
          </p>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-600">{certificate.summary}</p>
    </div>
  );
}
