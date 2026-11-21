import { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import {
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PROFILE_DATA,
  PROJECTS_LIST,
  SKILLS_LIST
} from '../data/portfolioData';
import { downloadPortfolioPdf } from '../utils/pdfGenerator';
import { ProfileAvatar } from './ProfileAvatar';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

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

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadPortfolioPdf();
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const skillGroups = ['Mobile', 'Frontend', 'Database', 'Tools'] as const;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-testid="resume-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B1120] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              Curriculum Vitae (CV)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pratinjau dokumen CV siap unduh dalam format PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleDownloadPdf()}
              disabled={downloading}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 disabled:opacity-70 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>PDF Terunduh</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloading ? 'Menyiapkan PDF...' : 'Unduh CV (PDF)'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Cetak</span>
            </button>

            <button
              type="button"
              aria-label="Tutup pratinjau CV"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable A4 CV Sheet */}
        <div
          id="cv-printable-sheet"
          className="rounded-xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-10 dark:border-slate-800"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                {PROFILE_DATA.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-sky-700">
                {PROFILE_DATA.headline}
              </p>
              <p className="mt-2 text-xs text-slate-600">
                {PROFILE_DATA.location} · {PROFILE_DATA.email} · {PROFILE_DATA.githubHandle} ·{' '}
                {PROFILE_DATA.linkedinHandle}
              </p>
            </div>
            <ProfileAvatar
              alt={`Pas foto ${PROFILE_DATA.name}`}
              className="h-24 w-[72px] rounded-lg border border-slate-200"
            />
          </div>

          <div className="mt-6 space-y-6 text-sm">
            <div>
              <h4 className="font-display text-xs font-bold tracking-wide text-slate-500 uppercase">
                Ringkasan Profil
              </h4>
              <p className="mt-2 leading-relaxed text-slate-700">{PROFILE_DATA.summary}</p>
            </div>

            <div>
              <h4 className="font-display text-xs font-bold tracking-wide text-slate-500 uppercase">
                Pendidikan
              </h4>
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="mt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-900">
                      {edu.institution} — {edu.degree} {edu.program}
                    </p>
                    <span className="font-mono text-xs text-slate-500">{edu.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">Status: {edu.status}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-display text-xs font-bold tracking-wide text-slate-500 uppercase">
                Keterampilan Teknis
              </h4>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {skillGroups.map((cat) => {
                  const items = SKILLS_LIST.filter((s) => s.category === cat)
                    .map((s) => s.name)
                    .join(', ');
                  return (
                    <p key={cat} className="text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold text-slate-900">{cat}:</span> {items}
                    </p>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="font-display text-xs font-bold tracking-wide text-slate-500 uppercase">
                Proyek Portofolio
              </h4>
              <div className="mt-2 space-y-3">
                {PROJECTS_LIST.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-slate-900">{proj.title}</p>
                      <span className="font-mono text-xs text-slate-500">
                        {proj.category} · {proj.status} · {proj.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      {proj.summary} ({proj.technologies.join(', ')})
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-xs font-bold tracking-wide text-slate-500 uppercase">
                Pengalaman & Aktivitas
              </h4>
              <div className="mt-2 space-y-3">
                {EXPERIENCE_LIST.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-slate-900">
                        {exp.title} — {exp.organization}
                      </p>
                      <span className="font-mono text-xs text-slate-500">{exp.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
