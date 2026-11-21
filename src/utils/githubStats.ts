export interface GitHubUserResponse {
  login: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepoResponse {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface AggregatedGitHubStats {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  totalForks: number;
  topLanguages: LanguageStat[];
  recentRepos: GitHubRepoResponse[];
  fetchedAt: string;
}

export function aggregateGitHubStats(
  user: GitHubUserResponse,
  repos: GitHubRepoResponse[],
  fetchedAt = new Date().toISOString()
): AggregatedGitHubStats {
  let totalStars = 0;
  let totalForks = 0;
  const languageCounts = new Map<string, number>();
  let totalWithLanguage = 0;

  for (const repo of repos) {
    totalStars += repo.stargazers_count || 0;
    totalForks += repo.forks_count || 0;
    if (repo.language) {
      totalWithLanguage += 1;
      languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
    }
  }

  const topLanguages: LanguageStat[] = Array.from(languageCounts.entries())
    .map(([language, count]) => ({
      language,
      count,
      percentage: totalWithLanguage > 0 ? Math.round((count / totalWithLanguage) * 100) : 0
    }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language))
    .slice(0, 6);

  const recentRepos = [...repos]
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    )
    .slice(0, 6);

  return {
    username: user.login,
    profileUrl: user.html_url,
    publicRepos: user.public_repos ?? repos.length,
    followers: user.followers ?? 0,
    totalStars,
    totalForks,
    topLanguages,
    recentRepos,
    fetchedAt
  };
}

export interface LanguageChartSegment {
  language: string;
  count: number;
  percentage: number;
  exactShare: number;
  arcLength: number;
  arcOffset: number;
  color: string;
}

export const LANGUAGE_CHART_COLORS = [
  '#0EA5E9', // sky-500
  '#06B6D4', // cyan-500
  '#6366F1', // indigo-500
  '#14B8A6', // teal-500
  '#F59E0B', // amber-500
  '#64748B'  // slate-500
] as const;

export function buildLanguageChartSegments(
  languages: LanguageStat[],
  circumference: number
): LanguageChartSegment[] {
  if (languages.length === 0 || circumference <= 0) {
    return [];
  }

  const totalCount = languages.reduce((sum, item) => sum + Math.max(0, item.count), 0);
  if (totalCount <= 0) {
    return [];
  }

  let runningOffset = 0;

  return languages.map((item, idx) => {
    const exactShare = item.count / totalCount;
    const arcLength = exactShare * circumference;
    const arcOffset = runningOffset;
    runningOffset += arcLength;

    return {
      language: item.language,
      count: item.count,
      percentage: item.percentage,
      exactShare,
      arcLength,
      arcOffset,
      color: LANGUAGE_CHART_COLORS[idx % LANGUAGE_CHART_COLORS.length]
    };
  });
}

export function formatShortDateId(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '-';
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(parsed);
}
