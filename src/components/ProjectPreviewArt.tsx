import type { ProjectItem } from '../data/portfolioData';
import { CheckSquare, MessageSquare, QrCode, ShieldCheck, TrendingUp } from 'lucide-react';

interface ProjectPreviewArtProps {
  variant: ProjectItem['previewVariant'];
  title: string;
  compact?: boolean;
}

export function ProjectPreviewArt({ variant, title, compact = false }: ProjectPreviewArtProps) {
  const heightClass = compact ? 'h-48' : 'h-64';

  if (variant === 'todo') {
    return (
      <div
        aria-label={`Pratinjau antarmuka ${title}`}
        className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0F172A]`}
      >
        <div className="w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-display text-[11px] font-semibold text-slate-900 dark:text-white">
              Tugas Hari Ini
            </span>
            <CheckSquare className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 rounded-md bg-slate-50 px-2 py-1.5 dark:bg-slate-800/70">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-500 shrink-0" />
              <span className="truncate text-[10px] text-slate-500 line-through dark:text-slate-400">
                Skema tabel SQLite
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-slate-50 px-2 py-1.5 dark:bg-slate-800/70">
              <span className="h-2.5 w-2.5 rounded-sm border border-sky-500 shrink-0" />
              <span className="truncate text-[10px] font-medium text-slate-800 dark:text-slate-200">
                Integrasi CRUD Flutter
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-slate-50 px-2 py-1.5 dark:bg-slate-800/70">
              <span className="h-2.5 w-2.5 rounded-sm border border-slate-400 shrink-0" />
              <span className="truncate text-[10px] text-slate-600 dark:text-slate-300">
                Uji simpan offline
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'laundry') {
    return (
      <div
        aria-label={`Pratinjau antarmuka ${title}`}
        className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0F172A]`}
      >
        <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-[11px] font-semibold text-slate-900 dark:text-white">
              Dashboard Order Laundry
            </span>
            <ShieldCheck className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
          </div>
          <div className="mb-3 grid grid-cols-3 gap-2 text-center font-mono tabular-nums">
            <div className="rounded-md bg-slate-50 p-1.5 dark:bg-slate-800/70">
              <div className="text-xs font-semibold text-slate-900 dark:text-white">14</div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400">Masuk</div>
            </div>
            <div className="rounded-md bg-slate-50 p-1.5 dark:bg-slate-800/70">
              <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">06</div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400">Proses</div>
            </div>
            <div className="rounded-md bg-slate-50 p-1.5 dark:bg-slate-800/70">
              <div className="text-xs font-semibold text-slate-900 dark:text-white">22</div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400">Selesai</div>
            </div>
          </div>
          <div className="space-y-1.5 text-[10px]">
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 dark:border-slate-800">
              <span className="font-medium text-slate-700 dark:text-slate-200">#LS-104 · Deep Clean</span>
              <span className="font-mono text-sky-600 dark:text-sky-400">Dicuci</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 dark:border-slate-800">
              <span className="font-medium text-slate-700 dark:text-slate-200">#LS-105 · Fast Wash</span>
              <span className="font-mono text-slate-500 dark:text-slate-400">Selesai</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'warung') {
    return (
      <div
        aria-label={`Pratinjau antarmuka ${title}`}
        className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0F172A]`}
      >
        <div className="flex w-52 flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-[11px] font-semibold text-slate-900 dark:text-white">
              Warung Dayat
            </span>
            <QrCode className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/70">
              <div className="text-[10px] font-semibold text-slate-800 dark:text-slate-100">Paket Hemat</div>
              <div className="mt-0.5 font-mono text-[9px] text-sky-600 dark:text-sky-400">Rp 15.000</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/70">
              <div className="text-[10px] font-semibold text-slate-800 dark:text-slate-100">Kopi Susu</div>
              <div className="mt-0.5 font-mono text-[9px] text-sky-600 dark:text-sky-400">Rp 8.000</div>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg bg-sky-600 px-2.5 py-1.5 text-[10px] font-medium text-white dark:bg-sky-500 dark:text-slate-950">
            <span>Keranjang · 2 item</span>
            <span className="font-mono">QR</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'chat') {
    return (
      <div
        aria-label={`Pratinjau antarmuka ${title}`}
        className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0F172A]`}
      >
        <div className="w-52 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-display text-[11px] font-semibold text-slate-900 dark:text-white">
              Ruang Obrolan
            </span>
            <MessageSquare className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
          </div>
          <div className="space-y-2 text-[10px]">
            <div className="max-w-[80%] rounded-lg bg-slate-100 px-2.5 py-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Progres navigasi halaman selesai?
            </div>
            <div className="ml-auto max-w-[80%] rounded-lg bg-sky-600 px-2.5 py-1.5 text-white dark:bg-sky-500 dark:text-slate-950">
              Sudah, input & daftar pesan berjalan.
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-md border border-slate-200 px-2 py-1 text-[9px] text-slate-400 dark:border-slate-700">
            <span>Tulis pesan...</span>
            <span className="font-semibold text-sky-500">Kirim</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`Pratinjau antarmuka ${title}`}
      className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0F172A]`}
    >
      <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-display text-[11px] font-semibold text-slate-900 dark:text-white">
            XAUDYFX · Edukasi & Komunitas
          </span>
          <TrendingUp className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
        </div>
        <div className="mb-2.5 rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/70">
          <svg viewBox="0 0 200 44" className="h-9 w-full" aria-hidden="true">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-sky-500"
              points="4,36 36,28 66,31 98,18 130,22 162,10 196,14"
            />
          </svg>
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
          <span>Materi Edukasi</span>
          <span>·</span>
          <span>Komunitas</span>
          <span>·</span>
          <span>Partner</span>
        </div>
      </div>
    </div>
  );
}
