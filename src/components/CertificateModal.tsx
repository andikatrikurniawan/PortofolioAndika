import { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, FileText, Image as ImageIcon, Printer, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolioData';
import { CertificateArtwork } from './CertificateArtwork';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>('document');
  const [forceIframePdf, setForceIframePdf] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const supportsInlinePdf =
    typeof navigator !== 'undefined' && navigator.pdfViewerEnabled !== false;

  useEffect(() => {
    setViewMode('document');
    setForceIframePdf(false);
    setDownloaded(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) {
    return null;
  }

  const handleDownload = async () => {
    try {
      const response = await fetch(certificate.pdfUrl);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = certificate.pdfFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    } catch {
      const link = document.createElement('a');
      link.href = certificate.pdfUrl;
      link.download = certificate.pdfFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      data-testid="certificate-pdf-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B1120] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header & Actions */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-xs text-sky-600 dark:text-sky-400">
              {certificate.issuer} · {certificate.credentialCode}
            </p>
            <h2
              id="cert-modal-title"
              className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
            >
              {certificate.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleDownload()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>PDF Terunduh</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh Sertifikat (PDF)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Cetak</span>
            </button>

            <button
              type="button"
              aria-label="Tutup penampil sertifikat"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Mode tampilan sertifikat"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-200/70 p-1 dark:border-slate-800 dark:bg-[#111827]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'document'}
              onClick={() => setViewMode('document')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'document'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gambar Sertifikat</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pdf'}
              onClick={() => setViewMode('pdf')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'pdf'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Penampil PDF Asli</span>
            </button>
          </div>

          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400 whitespace-nowrap"
          >
            <span>Buka File PDF Langsung</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Viewer Body */}
        {viewMode === 'document' ? (
          <CertificateArtwork certificate={certificate} variant="sheet" />
        ) : supportsInlinePdf || forceIframePdf ? (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800">
              <iframe
                src={certificate.pdfUrl}
                title={`Penampil PDF ${certificate.title}`}
                data-testid="certificate-pdf-iframe"
                className="h-[540px] w-full bg-slate-100 dark:bg-slate-900"
              />
            </div>
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              File: <span className="font-mono">{certificate.pdfFilename}</span> · Jika pratinjau PDF tidak termuat pada perangkat ini, gunakan tombol{' '}
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-600 hover:underline dark:text-sky-400"
              >
                Buka File PDF Langsung
              </a>
              .
            </p>
          </div>
        ) : (
          <div
            data-testid="certificate-pdf-fallback"
            className="mx-auto max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  Dokumen PDF Asli Siap Diakses
                </p>
                <p className="mt-1 truncate font-mono text-xs text-slate-600 dark:text-slate-300">
                  {certificate.pdfFilename}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={certificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap"
                >
                  <span>Buka File PDF Langsung</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setForceIframePdf(true)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <span>Muat Embed PDF</span>
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800">
              <img
                src={certificate.thumbnailUrl}
                alt={`Pratinjau halaman PDF ${certificate.title}`}
                referrerPolicy="no-referrer"
                className="h-auto w-full object-contain"
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Browser saat ini menonaktifkan plugin penampil PDF tertanam. Gunakan pratinjau halaman di atas, atau buka/unduh dokumen PDF asli secara langsung.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
