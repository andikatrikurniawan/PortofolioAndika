import { ExternalLink, GitFork, Github, RefreshCw, Star } from 'lucide-react';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { formatShortDateId } from '../utils/githubStats';

interface GitHubStatsProps {
  username?: string;
}

const LANGUAGE_SWATCHES = [
  'bg-sky-500',
  'bg-cyan-400',
  'bg-indigo-400',
  'bg-teal-400',
  'bg-slate-400',
  'bg-blue-400'
];

export function GitHubStats({ username = 'andikatrikurniawan' }: GitHubStatsProps) {
  const { stats, loading, error, refresh } = useGitHubStats(username);

  const topLanguageLabel = stats?.topLanguages[0]?.language ?? 'Belum tersedia';

  return (
    <div
      data-testid="github-stats-section"
      className="mt-14 border-t border-slate-200 pt-12 dark:border-slate-800"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-sky-400">
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Statistik GitHub Real-Time</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Aktivitas repositori publik @{username}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Data diambil langsung melalui GitHub REST API mencakup jumlah bintang, fork, dan bahasa pemrograman terbanyak.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            aria-label="Perbarui statistik GitHub"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{loading ? 'Memuat...' : 'Perbarui Data'}</span>
          </button>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0"
          >
            <span>Buka Profil GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Loading State */}
      {loading && !stats && (
        <div
          data-testid="github-stats-loading"
          aria-live="polite"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#111827]"
            />
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && !stats && (
        <div
          role="alert"
          data-testid="github-stats-error"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]"
        >
          <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Statistik GitHub belum dapat dimuat
          </p>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{error}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      )}

      {/* Success / Live Data State */}
      {stats && (
        <div data-testid="github-stats-content" className="mt-8 space-y-8">
          {/* 4-column Summary Metrics */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Repositori Publik</p>
              <p
                data-testid="github-total-repos"
                className="mt-1.5 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
              >
                {stats.publicRepos}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Stars</p>
              <p
                data-testid="github-total-stars"
                className="mt-1.5 flex items-center gap-2 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
              >
                <Star className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>{stats.totalStars}</span>
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Forks</p>
              <p
                data-testid="github-total-forks"
                className="mt-1.5 flex items-center gap-2 font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
              >
                <GitFork className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>{stats.totalForks}</span>
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Bahasa Terbanyak</p>
              <p
                data-testid="github-top-language"
                className="mt-1.5 truncate font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {topLanguageLabel}
              </p>
            </div>
          </div>

          {/* Languages Breakdown + Recent Repositories */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Most Used Languages */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] lg:col-span-5">
              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Bahasa Pemrograman Terbanyak
              </h4>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Distribusi bahasa utama dari seluruh repositori publik.
              </p>

              {stats.topLanguages.length === 0 ? (
                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                  Belum ada metadata bahasa pada repositori publik.
                </p>
              ) : (
                <>
                  {/* Stacked Proportion Bar */}
                  <div
                    aria-hidden="true"
                    className="mt-5 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                  >
                    {stats.topLanguages.map((lang, idx) => (
                      <div
                        key={lang.language}
                        className={LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length]}
                        style={{ width: `${Math.max(lang.percentage, 4)}%` }}
                      />
                    ))}
                  </div>

                  {/* Unboxed Tabular List */}
                  <ul
                    data-testid="github-languages-list"
                    className="mt-5 divide-y divide-slate-200 dark:divide-slate-800"
                  >
                    {stats.topLanguages.map((lang, idx) => (
                      <li
                        key={lang.language}
                        className="flex items-center justify-between py-2.5 text-sm first:pt-0 last:pb-0"
                      >
                        <span className="flex items-center gap-2.5 font-medium text-slate-800 dark:text-slate-200">
                          <span
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 rounded-xs ${LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length]}`}
                          />
                          <span>{lang.language}</span>
                        </span>
                        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {lang.count} repo · {lang.percentage}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* Top / Recent Public Repositories */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827] lg:col-span-7">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Repositori Publik Terbaru
                </h4>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Pembaruan: {formatShortDateId(stats.fetchedAt)}
                </span>
              </div>

              {stats.recentRepos.length === 0 ? (
                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                  Belum ada repositori publik yang tersedia.
                </p>
              ) : (
                <ul
                  data-testid="github-repos-list"
                  className="mt-4 divide-y divide-slate-200 dark:divide-slate-800"
                >
                  {stats.recentRepos.map((repo) => (
                    <li key={repo.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-sky-600 hover:underline dark:text-sky-400"
                        >
                          <span>{repo.name}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {repo.language && <span>{repo.language}</span>}
                          <span>★ {repo.stargazers_count}</span>
                          <span>Fork {repo.forks_count}</span>
                        </div>
                      </div>

                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {repo.description || `Repositori publik · Diperbarui ${formatShortDateId(repo.updated_at)}`}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {error && (
            <p role="status" className="text-xs text-amber-500">
              Catatan pembaruan: {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
