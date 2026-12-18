/**
 * Live, cached numbers for the repo bar. Unauthenticated GitHub API, read at
 * most once an hour per region; any failure returns null and the bar simply
 * leaves the figure out, so a stale or invented number is never shown.
 */

const API = "https://api.github.com";
const HOUR = 3600;

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "thefourthr-site" },
      next: { revalidate: HOUR },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function issueCount(repo: string, state: "open" | "closed"): Promise<number | null> {
  const data = await getJson<{ total_count: number }>(
    `${API}/search/issues?q=repo:${repo}+is:issue+is:${state}&per_page=1`,
  );
  return typeof data?.total_count === "number" ? data.total_count : null;
}

export type RepoStats = { open: number | null; closed: number | null; pushedAt: string | null };

export async function repoStats(repo: string): Promise<RepoStats> {
  const [open, closed, meta] = await Promise.all([
    issueCount(repo, "open"),
    issueCount(repo, "closed"),
    getJson<{ pushed_at?: string }>(`${API}/repos/${repo}`),
  ]);
  return { open, closed, pushedAt: meta?.pushed_at ?? null };
}
