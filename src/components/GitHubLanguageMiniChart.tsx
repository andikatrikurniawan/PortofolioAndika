import { useState } from 'react';
import { Github, RefreshCw } from 'lucide-react';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { buildLanguageChartSegments, formatShortDateId } from '../utils/githubStats';

interface GitHubLanguageMiniChartProps {
  username?: string;
}

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function GitHubLanguageMiniChart({
  username = 'andikatrikurniawan'
}: GitHubLanguageMiniChartProps) {
  const { stats, loading, error, refresh } = useGitHubStats(username);
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);

  const segments = stats ? buildLanguageChartSegments(stats.topLanguages, CIRCUMFERENCE) : [];
  const totalTrackedRepos = segments.reduce((sum, seg) => sum + seg.count, 0);

  const activeLanguageName = hoveredLang ?? selectedLang;
  const activeSegment =
    segments.find((seg) => seg.language === activeLanguageName) ?? null;

  const chartSummaryLabel =
    segments.length > 0
      ? `Grafik distribusi bahasa pemrograman GitHub @${username}: ${segments
          .map((s) => `${s.language} ${s.percentage}% (${s.count} repositori)`)
          .join(', ')}`
      : `Grafik distribusi bahasa pemrograman GitHub @${username}`;

  return (
    <div
      data-testid="skills-github-chart"
      className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-sky-600 dark:text-sky-400">
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Distribusi Bahasa GitHub</span>
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
            Proporsi bahasa pada repositori @{username}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Visualisasi langsung berdasarkan repositori publik yang diambil melalui GitHub REST API.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          aria-label="Perbarui distribusi bahasa GitHub"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{loading ? 'Memuat...' : 'Perbarui'}</span>
        </button>
      </div>

      {/* Loading State */}
      {loading && !stats && (
        <div
          data-testid="skills-chart-loading"
          aria-live="polite"
          className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12"
        >
          <div className="mx-auto h-36 w-36 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800 md:col-span-4" />
          <div className="space-y-3 md:col-span-8">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-7 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800"
              />
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!loading && error && !stats && (
        <div data-testid="skills-chart-error" role="alert" className="mt-6">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Distribusi bahasa GitHub belum dapat dimuat
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{error}</p>
          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-3 inline-flex min-h-[36px] items-center rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Empty State */}
      {stats && segments.length === 0 && (
        <p data-testid="skills-chart-empty" className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Belum ada metadata bahasa pemrograman pada repositori publik.
        </p>
      )}

      {/* Visual Mini-Chart + Interactive Breakdown */}
      {stats && segments.length > 0 && (
        <div data-testid="skills-chart-content">
          <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* SVG Donut Ring Mini-Chart */}
            <div className="flex flex-col items-center justify-center md:col-span-4">
              <div className="relative h-40 w-40">
                <svg
                  viewBox="0 0 120 120"
                  role="img"
                  aria-label={chartSummaryLabel}
                  className="h-full w-full overflow-visible"
                >
                  <title>{chartSummaryLabel}</title>
                  <circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="12"
                    className="text-slate-100 dark:text-slate-800"
                  />
                  {segments.map((seg) => {
                    const isFocused = activeSegment?.language === seg.language;
                    const dimmed = Boolean(activeSegment && !isFocused);
                    return (
                      <circle
                        key={seg.language}
                        cx="60"
                        cy="60"
                        r={RADIUS}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isFocused ? 15 : 12}
                        strokeDasharray={`${seg.arcLength} ${CIRCUMFERENCE}`}
                        strokeDashoffset={-seg.arcOffset}
                        transform="rotate(-90 60 60)"
                        style={{
                          opacity: dimmed ? 0.35 : 1,
                          transition: 'opacity 150ms ease, stroke-width 150ms ease',
                          cursor: 'pointer'
                        }}
                        onMouseEnter={() => setHoveredLang(seg.language)}
                        onMouseLeave={() => setHoveredLang(null)}
                        onClick={() =>
                          setSelectedLang((prev) =>
                            prev === seg.language ? null : seg.language
                          )
                        }
                      />
                    );
                  })}
                </svg>

                {/* Center Metric Readout */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                  {activeSegment ? (
                    <>
                      <span
                        data-testid="skills-chart-center-value"
                        className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
                      >
                        {activeSegment.percentage}%
                      </span>
                      <span className="mt-0.5 max-w-[92px] truncate text-xs font-semibold text-sky-600 dark:text-sky-400">
                        {activeSegment.language}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                        {activeSegment.count} repo
                      </span>
                    </>
                  ) : (
                    <>
                      <span
                        data-testid="skills-chart-center-value"
                        className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
                      >
                        {totalTrackedRepos}
                      </span>
                      <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Repo Terukur
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-sky-600 dark:text-sky-400">
                        {segments.length} bahasa
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Proportional Horizontal Mini-Bars */}
            <div className="md:col-span-8">
              <div
                data-testid="skills-chart-bars"
                className="space-y-2.5"
              >
                {segments.map((seg) => {
                  const isFocused = activeSegment?.language === seg.language;
                  const isSelected = selectedLang === seg.language;
                  return (
                    <button
                      key={seg.language}
                      type="button"
                      aria-pressed={isSelected}
                      onMouseEnter={() => setHoveredLang(seg.language)}
                      onMouseLeave={() => setHoveredLang(null)}
                      onClick={() =>
                        setSelectedLang((prev) =>
                          prev === seg.language ? null : seg.language
                        )
                      }
                      className={`block w-full rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                        isFocused
                          ? 'bg-slate-100 dark:bg-slate-800/80'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="flex min-w-0 items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 shrink-0 rounded-xs"
                            style={{ backgroundColor: seg.color }}
                          />
                          <span className="truncate">{seg.language}</span>
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                          {seg.count} repo · {seg.percentage}%
                        </span>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                      >
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{
                            width: `${Math.max(seg.exactShare * 100, 4)}%`,
                            backgroundColor: seg.color
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quiet Metadata Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>
              Total {stats.publicRepos} repositori publik · Pembaruan:{' '}
              {formatShortDateId(stats.fetchedAt)}
            </span>
            <span>Klik atau arahkan kursor pada bahasa untuk menyorot porsi diagram</span>
          </div>
        </div>
      )}
    </div>
  );
}
