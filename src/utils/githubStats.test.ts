import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aggregateGitHubStats,
  buildLanguageChartSegments,
  formatShortDateId,
  type GitHubRepoResponse,
  type GitHubUserResponse
} from './githubStats';

const SAMPLE_USER: GitHubUserResponse = {
  login: 'andikatrikurniawan',
  name: 'andikatrikurniawan_Dev',
  bio: 'Terus lah belajar dan belajar',
  html_url: 'https://github.com/andikatrikurniawan',
  public_repos: 14,
  followers: 3,
  following: 2
};

const SAMPLE_REPOS: GitHubRepoResponse[] = [
  {
    id: 1,
    name: 'AppsWarkop',
    html_url: 'https://github.com/andikatrikurniawan/AppsWarkop',
    description: 'Aplikasi mobile warung',
    stargazers_count: 4,
    forks_count: 1,
    language: 'Dart',
    fork: false,
    updated_at: '2026-10-01T10:00:00Z'
  },
  {
    id: 2,
    name: 'AppChatCenter',
    html_url: 'https://github.com/andikatrikurniawan/AppChatCenter',
    description: null,
    stargazers_count: 2,
    forks_count: 0,
    language: 'Dart',
    fork: false,
    updated_at: '2026-11-01T10:00:00Z'
  },
  {
    id: 3,
    name: 'AppLaundrySepatu',
    html_url: 'https://github.com/andikatrikurniawan/AppLaundrySepatu',
    description: 'Sistem laundry sepatu',
    stargazers_count: 1,
    forks_count: 2,
    language: 'TypeScript',
    fork: false,
    updated_at: '2026-11-15T10:00:00Z'
  },
  {
    id: 4,
    name: 'portofolio_andika',
    html_url: 'https://github.com/andikatrikurniawan/portofolio_andika',
    description: null,
    stargazers_count: 0,
    forks_count: 0,
    language: null,
    fork: false,
    updated_at: '2026-09-01T10:00:00Z'
  }
];

test('aggregateGitHubStats computes total stars, forks, and top languages accurately', () => {
  const stats = aggregateGitHubStats(SAMPLE_USER, SAMPLE_REPOS, '2026-11-20T12:00:00Z');

  assert.equal(stats.username, 'andikatrikurniawan');
  assert.equal(stats.publicRepos, 14);
  assert.equal(stats.followers, 3);
  assert.equal(stats.totalStars, 7);
  assert.equal(stats.totalForks, 3);

  assert.deepEqual(stats.topLanguages, [
    { language: 'Dart', count: 2, percentage: 67 },
    { language: 'TypeScript', count: 1, percentage: 33 }
  ]);

  assert.equal(stats.recentRepos[0].name, 'AppsWarkop');
  assert.equal(stats.recentRepos.length, 4);
});

test('aggregateGitHubStats handles empty repository lists cleanly', () => {
  const stats = aggregateGitHubStats(
    { ...SAMPLE_USER, public_repos: 0 },
    [],
    '2026-11-20T12:00:00Z'
  );
  assert.equal(stats.totalStars, 0);
  assert.equal(stats.totalForks, 0);
  assert.deepEqual(stats.topLanguages, []);
  assert.deepEqual(stats.recentRepos, []);
});

test('buildLanguageChartSegments computes proportional SVG arcs summing to circumference', () => {
  const circumference = 2 * Math.PI * 44;
  assert.deepEqual(buildLanguageChartSegments([], circumference), []);

  const single = buildLanguageChartSegments(
    [{ language: 'Dart', count: 3, percentage: 100 }],
    circumference
  );
  assert.equal(single.length, 1);
  assert.equal(single[0].arcOffset, 0);
  assert.ok(Math.abs(single[0].arcLength - circumference) < 1e-6);

  const multi = buildLanguageChartSegments(
    [
      { language: 'Dart', count: 2, percentage: 67 },
      { language: 'TypeScript', count: 1, percentage: 33 }
    ],
    circumference
  );
  assert.equal(multi.length, 2);
  assert.equal(multi[0].arcOffset, 0);
  assert.ok(Math.abs(multi[1].arcOffset - multi[0].arcLength) < 1e-6);
  const totalArc = multi.reduce((sum, seg) => sum + seg.arcLength, 0);
  assert.ok(Math.abs(totalArc - circumference) < 1e-6);
  assert.notEqual(multi[0].color, multi[1].color);
});

test('formatShortDateId handles valid and invalid ISO timestamps', () => {
  assert.notEqual(formatShortDateId('2026-11-15T10:00:00Z'), '-');
  assert.equal(formatShortDateId('invalid-date'), '-');
});
