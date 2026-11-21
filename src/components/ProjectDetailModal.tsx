import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS_LIST, type ProjectItem } from '../data/portfolioData';
import { getAdjacentProjects } from '../utils/portfolioLogic';
import { ProjectPreviewArt } from './ProjectPreviewArt';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const { previous, next } = getAdjacentProjects(PROJECTS_LIST, project.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      data-testid="project-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-sky-600 dark:text-sky-400">
                {project.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>Status: {project.status}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-detail-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Tutup detail proyek"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Visual Mockup Preview */}
        <div className="mt-4">
          <ProjectPreviewArt variant={project.previewVariant} title={project.title} compact />
        </div>

        {/* Structured Details matching PRD §7.3 */}
        <div className="mt-5 space-y-5">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Ringkasan Masalah & Kebutuhan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.problemStatement}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Tujuan & Target Pengguna
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.objective}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Target pengguna: {project.targetUsers}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Peran & Kontribusi Pribadi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.roleAndContribution}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 dark:border-slate-800 md:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Fitur Utama yang Diimplementasikan
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="leading-relaxed">
                    — {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Teknologi & Tools
              </h3>
              <p className="mt-2.5 font-mono text-sm text-sky-600 dark:text-sky-400">
                {project.technologies.join(' · ')}
              </p>

              <div className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B1120]">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  Ketersediaan Repository & Demo
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Repository: {project.repoStatus}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Demo: {project.demoStatus}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Profil GitHub</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation between projects + Close */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!previous}
              onClick={() => previous && onSelectProject(previous)}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onSelectProject(next)}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            Tutup Detail
          </button>
        </div>
      </div>
    </div>
  );
}
