import { ArrowDownRight, Github, Linkedin, Mail, Maximize2, Moon, Smartphone, Sun } from 'lucide-react';
import { PROFILE_DATA, PROJECTS_LIST } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenPhoto: () => void;
}

export function HeroSection({ theme, onToggleTheme, onOpenProject, onOpenPhoto }: HeroSectionProps) {
  const featuredProject = PROJECTS_LIST[0];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <Reveal immediate delay={0.04} className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
                {PROFILE_DATA.subHeadline}
              </p>

              <h1
                id="hero-heading"
                className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] [text-wrap:balance]"
              >
                {PROFILE_DATA.name}
              </h1>

              <p className="mt-3 font-display text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-xl">
                {PROFILE_DATA.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE_DATA.summary}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 whitespace-nowrap shrink-0"
                >
                  <span>Lihat Proyek</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 whitespace-nowrap shrink-0"
                >
                  Hubungi Saya
                </a>

                {/* Theme Switch placed in Hero toolbar per Top Bar Contract */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-pressed={theme === 'dark'}
                  aria-label={theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-transparent px-4 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 whitespace-nowrap shrink-0"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-4 w-4 text-sky-400" aria-hidden="true" />
                      <span>Tema Terang</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-sky-600" aria-hidden="true" />
                      <span>Tema Gelap</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quiet Social Links Row */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 rounded-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 rounded-sm"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 rounded-sm"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE_DATA.email}</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Profile & Featured Mobile Showcase Card matching height */}
          <Reveal immediate delay={0.12} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] lg:col-span-5 lg:h-full">
            <div className="flex items-center justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenPhoto}
                  aria-label={`Perbesar foto profil ${PROFILE_DATA.name}`}
                  className="group relative shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                  <ProfileAvatar
                    alt={`Foto profil ${PROFILE_DATA.name}`}
                    className="h-16 w-16 rounded-xl border border-slate-200 transition-transform duration-200 group-hover:scale-[1.03] dark:border-slate-700"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-md bg-slate-950/75 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3 w-3" />
                  </span>
                </button>
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Profil Pengembang
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {PROFILE_DATA.location} · Terbuka untuk Kolaborasi & Karier
                  </p>
                  <button
                    type="button"
                    onClick={onOpenPhoto}
                    className="mt-1 text-xs font-medium text-sky-600 hover:underline dark:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-sm"
                  >
                    Lihat Foto Profil
                  </button>
                </div>
              </div>
              <Smartphone className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            </div>

            <div className="my-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Latar Belakang Pendidikan
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {PROFILE_DATA.institution}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {PROFILE_DATA.degree} {PROFILE_DATA.program} · {PROFILE_DATA.educationStatus}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                  Proyek Sorotan · {featuredProject.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {featuredProject.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {featuredProject.summary}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {featuredProject.technologies.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(featuredProject.id)}
                    className="text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-sm whitespace-nowrap shrink-0"
                  >
                    Buka Detail
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Teknologi inti: Flutter · Dart · React · Next.js · Laravel · SQLite · MySQL
            </div>
          </Reveal>
        </div>

        {/* Full-width 4-column Summary Strip below Hero Split */}
        <Reveal immediate delay={0.18} className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Fokus Pengembangan</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              Mobile & Web App
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Institusi Akademik</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              Teknik Informatika UNINDRA
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Inventaris Proyek</p>
            <p className="mt-1 font-display text-base font-semibold tabular-nums text-slate-900 dark:text-white">
              {PROJECTS_LIST.length} Proyek Terdokumentasi
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Komitmen Konten</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
              Status & Peran Transparan
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
