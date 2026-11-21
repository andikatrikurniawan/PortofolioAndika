import { useState } from 'react';
import {
  SKILL_CATEGORIES,
  SKILLS_LIST,
  type SkillCategory
} from '../data/portfolioData';
import { filterSkills } from '../utils/portfolioLogic';
import { GitHubLanguageMiniChart } from './GitHubLanguageMiniChart';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | SkillCategory>('Semua');

  const visibleSkills = filterSkills(SKILLS_LIST, selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
              Kemampuan Teknis
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl [text-wrap:balance]"
            >
              Teknologi yang dipelajari dan diterapkan dalam proyek
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Setiap keterampilan dikelompokkan berdasarkan kategori beserta konteks penggunaannya, dilengkapi distribusi bahasa aktual dari repositori GitHub.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori keterampilan"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#111827]"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Skills Grid */}
        <Reveal delay={0.08}>
        <div
          data-testid="skills-grid"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="text-xs font-medium text-sky-600 dark:text-sky-400">
                    {skill.category}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.context}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Konteks: {skill.relatedProjects.join(' · ')}
              </div>
            </article>
          ))}
        </div>
        </Reveal>

        {/* GitHub Repository Language Distribution Mini-Chart */}
        <Reveal delay={0.12}>
          <GitHubLanguageMiniChart username="andikatrikurniawan" />
        </Reveal>
      </div>
    </section>
  );
}
