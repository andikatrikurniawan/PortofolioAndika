import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  RotateCcw,
  Send
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import {
  simulateContactSubmission,
  validateContactForm,
  type ContactFormValues,
  type ContactSubmissionResponse
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  organization: '',
  topic: 'Rekrutmen / HRD',
  message: ''
};

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<ContactSubmissionResponse | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleResetSuccess = () => {
    setSubmission(null);
    setSubmitError(null);
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmission(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await simulateContactSubmission(values, 850);
      setSubmission(response);
      setValues(INITIAL_VALUES);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengirim pesan. Silakan coba kembali.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const messageLength = values.message.trim().length;

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Kontak Resmi
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
          >
            Mari berdiskusi mengenai peluang kerja atau kolaborasi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Sampaikan pertanyaan, penawaran rekrutmen, atau rencana kerja sama proyek melalui formulir kontak resmi di bawah ini.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Primary: Formal Contact Form */}
          <Reveal
            delay={0.06}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] sm:p-8 lg:col-span-8"
          >
            {submission ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="contact-success-banner"
                className="py-4"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                      Referensi: {submission.referenceId}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      Pesan Berhasil Terkirim
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Terima kasih,{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {submission.senderName}
                      </span>
                      . Pesan Anda mengenai{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {submission.topic}
                      </span>{' '}
                      telah dicatat dan konfirmasi akan ditindaklanjuti ke{' '}
                      <span className="font-mono text-xs text-sky-600 dark:text-sky-400">
                        {submission.senderEmail}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-4 text-xs dark:border-slate-800 sm:grid-cols-3">
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Penerima</dt>
                    <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                      {PROFILE_DATA.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Organisasi</dt>
                    <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                      {submission.organization || 'Individu / Tidak dicantumkan'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Status Pengiriman</dt>
                    <dd className="mt-1 font-medium text-sky-600 dark:text-sky-400">
                      Diterima (Simulasi API)
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handleResetSuccess}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kirim Pesan Lain</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Formulir Pesan Resmi
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Lengkapi kolom bertanda wajib (*) agar pesan dapat segera ditindaklanjuti.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-busy={isSubmitting}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Nama Lengkap <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Contoh: Budi Santoso"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-rose-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Alamat Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="nama@perusahaan.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-rose-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-organization"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Perusahaan / Institusi (Opsional)
                      </label>
                      <input
                        id="contact-organization"
                        type="text"
                        disabled={isSubmitting}
                        value={values.organization ?? ''}
                        onChange={(e) => setValues({ ...values, organization: e.target.value })}
                        placeholder="Contoh: PT Teknologi Digital"
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Keperluan <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="contact-topic"
                        disabled={isSubmitting}
                        value={values.topic}
                        onChange={(e) => setValues({ ...values, topic: e.target.value })}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                      >
                        <option value="Rekrutmen / HRD">Rekrutmen / HRD</option>
                        <option value="Kolaborasi Proyek">Kolaborasi Proyek</option>
                        <option value="Pengembangan Aplikasi">Pengembangan Aplikasi</option>
                        <option value="Diskusi Teknis">Diskusi Teknis</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Pesan <span aria-hidden="true">*</span>
                      </label>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {messageLength} karakter
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      disabled={isSubmitting}
                      value={values.message}
                      onChange={(e) => {
                        setValues({ ...values, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tuliskan ringkasan kebutuhan, posisi yang ditawarkan, atau detail kolaborasi..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs text-rose-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="text-xs font-medium text-rose-500">
                      {submitError}
                    </p>
                  )}

                  <div className="flex items-center justify-end pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Mengirim Pesan...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Kirim Pesan</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </Reveal>

          {/* Secondary: Correspondence Info (no static external link cards) */}
          <Reveal
            delay={0.12}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] lg:col-span-4"
          >
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Informasi Korespondensi
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Rincian penerima pesan dan dokumen pendukung portofolio.
              </p>

              <dl className="mt-5 divide-y divide-slate-200 text-sm dark:divide-slate-800">
                <div className="py-3 first:pt-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Penerima</dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {PROFILE_DATA.name}
                  </dd>
                </div>

                <div className="py-3">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Domisili</dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {PROFILE_DATA.location}
                  </dd>
                </div>

                <div className="py-3">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Ketersediaan</dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    Terbuka untuk Rekrutmen Full-Time & Proyek
                  </dd>
                </div>

                <div className="py-3 last:pb-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Alamat Email</dt>
                  <dd className="mt-1 break-all font-mono text-xs text-sky-600 dark:text-sky-400">
                    {PROFILE_DATA.email}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-sky-500" aria-hidden="true" />
                    <span>Alamat Email Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Salin Alamat Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Buka Pratinjau CV (PDF)</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
