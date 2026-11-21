import { useCallback, useEffect, useState } from 'react';
import {
  aggregateGitHubStats,
  type AggregatedGitHubStats,
  type GitHubRepoResponse,
  type GitHubUserResponse
} from '../utils/githubStats';

const CACHE_TTL_MS = 5 * 60 * 1000;

interface StoreEntry {
  stats: AggregatedGitHubStats | null;
  loading: boolean;
  error: string | null;
  inflight: Promise<void> | null;
  listeners: Set<() => void>;
}

const storeMap = new Map<string, StoreEntry>();

function readCachedStats(username: string): AggregatedGitHubStats | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(`github_stats_cache_${username}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AggregatedGitHubStats;
    const age = Date.now() - new Date(parsed.fetchedAt).getTime();
    if (Number.isFinite(age) && age >= 0 && age < CACHE_TTL_MS) {
      return parsed;
    }
  } catch {
    // Ignore malformed sessionStorage cache
  }
  return null;
}

function getOrCreateEntry(username: string): StoreEntry {
  let entry = storeMap.get(username);
  if (!entry) {
    const cached = readCachedStats(username);
    entry = {
      stats: cached,
      loading: !cached,
      error: null,
      inflight: null,
      listeners: new Set()
    };
    storeMap.set(username, entry);
  }
  return entry;
}

function notifyListeners(entry: StoreEntry): void {
  for (const listener of entry.listeners) {
    listener();
  }
}

async function loadGitHubStats(username: string, bypassCache = false): Promise<void> {
  const entry = getOrCreateEntry(username);

  if (!bypassCache) {
    const cached = readCachedStats(username);
    if (cached) {
      entry.stats = cached;
      entry.loading = false;
      entry.error = null;
      notifyListeners(entry);
      return;
    }
    if (entry.inflight) {
      return entry.inflight;
    }
  }

  entry.loading = true;
  entry.error = null;
  notifyListeners(entry);

  const requestPromise = (async () => {
    try {
      const headers = { Accept: 'application/vnd.github+json' };
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
          { headers }
        )
      ]);

      if (!userRes.ok) {
        if (userRes.status === 403) {
          throw new Error(
            'Batas permintaan GitHub API tercapai sementara. Silakan coba lagi nanti.'
          );
        }
        throw new Error(`Gagal memuat profil GitHub (HTTP ${userRes.status}).`);
      }

      if (!reposRes.ok) {
        if (reposRes.status === 403) {
          throw new Error(
            'Batas permintaan GitHub API tercapai sementara. Silakan coba lagi nanti.'
          );
        }
        throw new Error(`Gagal memuat daftar repositori GitHub (HTTP ${reposRes.status}).`);
      }

      const userData = (await userRes.json()) as GitHubUserResponse;
      const reposData = (await reposRes.json()) as GitHubRepoResponse[];
      const aggregated = aggregateGitHubStats(userData, reposData);

      if (typeof window !== 'undefined') {
        try {
          window.sessionStorage.setItem(
            `github_stats_cache_${username}`,
            JSON.stringify(aggregated)
          );
        } catch {
          // Ignore storage quota errors
        }
      }

      entry.stats = aggregated;
      entry.error = null;
    } catch (err) {
      entry.error =
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan jaringan saat mengambil data GitHub.';
    } finally {
      entry.loading = false;
      entry.inflight = null;
      notifyListeners(entry);
    }
  })();

  entry.inflight = requestPromise;
  return requestPromise;
}

export function useGitHubStats(username = 'andikatrikurniawan') {
  const [, setVersion] = useState(0);

  useEffect(() => {
    const entry = getOrCreateEntry(username);
    const forceUpdate = () => setVersion((v) => v + 1);
    entry.listeners.add(forceUpdate);

    void loadGitHubStats(username, false);

    return () => {
      entry.listeners.delete(forceUpdate);
    };
  }, [username]);

  const entry = getOrCreateEntry(username);

  const refresh = useCallback(async () => {
    await loadGitHubStats(username, true);
  }, [username]);

  return {
    stats: entry.stats,
    loading: entry.loading,
    error: entry.error,
    refresh
  };
}
