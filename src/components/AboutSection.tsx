import { useState } from 'react';
import { Award, Briefcase, FileText, GraduationCap } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATE_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PROFILE_DATA,
  type CertificateCategory,
  type CertificateItem
} from '../data/portfolioData';
import { filterCertificates } from '../utils/portfolioLogic';
import { CertificateArtwork } from './CertificateArtwork';
import { CertificateModal } from './CertificateModal';
import { ProfileAvatar } from './ProfileAvatar';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onOpenPhoto?: () => void;
}

export function AboutSection({ onOpenPhoto }: AboutSectionProps) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [certCategory, setCertCategory] = useState<'Semua' | CertificateCategory>('Semua');

  const visibleCertificates = filterCertificates(CERTIFICATE_LIST, certCategory);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Tentang Saya & Latar Belakang
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
          >
            Membangun perangkat lunak yang terstruktur dan mudah digunakan
          </h2>
        </Reveal>

        {/* About Narrative + Career Interests */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal delay={0.05} className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 lg:col-span-7">
            {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.12} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] lg:col-span-5">
            <div className="mb-5 flex items-center gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
              <button
                type="button"
                onClick={onOpenPhoto}
                aria-label={`Perbesar foto profil ${PROFILE_DATA.name}`}
                className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <ProfileAvatar
                  alt={`Foto profil ${PROFILE_DATA.name}`}
                  className="h-20 w-[60px] rounded-xl border border-slate-200 transition-opacity hover:opacity-90 dark:border-slate-700"
                />
              </button>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE_DATA.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {PROFILE_DATA.program} · {PROFILE_DATA.institution}
                </p>
                {onOpenPhoto && (
                  <button
                    type="button"
                    onClick={onOpenPhoto}
                    className="mt-1.5 text-xs font-medium text-sky-600 hover:underline dark:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-sm"
                  >
                    Lihat Foto Resmi
                  </button>
                )}
              </div>
            </div>

            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Minat & Fokus Karier
            </h3>
            <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {PROFILE_DATA.careerInterests.map((interest) => (
                <li
                  key={interest}
                  className="py-3 text-sm font-medium text-slate-700 first:pt-0 last:pb-0 dark:text-slate-200"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Education & Experience Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education (FR-06) */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Pendidikan
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              {EDUCATION_LIST.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]"
                >
                  <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                    {edu.degree} · {edu.period}
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    Program Studi {edu.program}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Status: {edu.status}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {edu.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Experience & Activities (FR-07) */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Pengalaman & Aktivitas
              </h3>
            </div>

            <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111827]">
              {EXPERIENCE_LIST.map((exp) => (
                <article key={exp.id} className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-sky-600 dark:text-sky-400">
                    {exp.organization} · {exp.type}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {exp.deliverables.map((del) => (
                      <li key={del}>— {del}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Certificates (FR-08) */}
        <Reveal className="mt-14">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
            <div className="max-w-lg">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Sertifikat & Pelatihan ({CERTIFICATE_LIST.length})
                </h3>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Dokumentasi resmi sertifikat pelatihan dan webinar beserta pratinjau gambar serta akses file PDF asli.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori sertifikat"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#111827] xl:flex-nowrap xl:shrink-0"
            >
              {CERTIFICATE_CATEGORIES.map((category) => {
                const active = certCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertCategory(category)}
                    className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="certificates-grid"
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleCertificates.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-500/50 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Buka pratinjau sertifikat ${cert.title}`}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-xl"
                  >
                    <CertificateArtwork certificate={cert} variant="thumbnail" />
                  </button>

                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    {cert.date} · {cert.credentialStatus}
                  </p>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-sky-600 dark:text-sky-400">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                  <span className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                    {cert.credentialCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Lihat sertifikat PDF ${cert.title}`}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-sky-600 hover:text-white dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-sky-500 dark:hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lihat PDF</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
