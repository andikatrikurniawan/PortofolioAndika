import { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import {
  PROJECTS_LIST,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectPreviewArt } from './ProjectPreviewArt';
import { GitHubStats } from './GitHubStats';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'Semua' | ProjectCategory> = ['Semua', 'Mobile', 'Web'];
const STATUSES: Array<'Semua' | ProjectStatus> = ['Semua', 'Selesai', 'Berjalan', 'Prototype', 'Latihan'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProjectCategory>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | ProjectStatus>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = filterProjects(
    PROJECTS_LIST,
    selectedCategory,
    selectedStatus,
    searchQuery
  );

  const resetFilters = () => {
    setSelectedCategory('Semua');
    setSelectedStatus('Semua');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Inventaris Karya & Studi Kasus
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
          >
            Proyek pengembangan aplikasi mobile dan web
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Pilih kartu proyek untuk melihat rincian masalah, peran pribadi, fitur yang diimplementasikan, serta status pengerjaan yang akurat.
          </p>
        </Reveal>

        {/* Filter & Search Toolbar */}
        <Reveal delay={0.06} className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#0B1120]"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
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

            {/* Status Filter Select */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="project-status-filter"
                className="text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap"
              >
                Status:
              </label>
              <select
                id="project-status-filter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as 'Semua' | ProjectStatus)}
                className="min-h-[38px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <label htmlFor="project-search-input" className="sr-only">
              Cari proyek atau teknologi
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="project-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari proyek atau teknologi..."
              className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 dark:placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            />
          </div>
        </Reveal>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div
            data-testid="projects-empty-state"
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#111827]"
          >
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Tidak ada proyek yang sesuai filter
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Coba ubah kategori, status, atau kata kunci pencarian.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Atur Ulang Filter
            </button>
          </div>
        ) : (
          <Reveal delay={0.1}>
          <div
            data-testid="projects-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => {
              const isFeatured = index === 0 && filteredProjects.length >= 4;
              return (
                <article
                  key={project.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-500/50 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50 ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <ProjectPreviewArt
                      variant={project.previewVariant}
                      title={project.title}
                      compact
                    />

                    {/* Unboxed Metadata Line per Zero-Pill Discipline */}
                    <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-sky-600 dark:text-sky-400">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Status: {project.status}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.technologies.join(' · ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Lihat detail proyek ${project.title}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-sky-600 hover:text-white dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-sky-500 dark:hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    >
                      <span>Detail Proyek</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          </Reveal>
        )}

        <Reveal delay={0.08}>
          <GitHubStats username="andikatrikurniawan" />
        </Reveal>
      </div>
    </section>
  );
}
