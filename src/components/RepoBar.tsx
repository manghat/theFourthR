import { BUILD } from "@/content/build";
import { SITE } from "@/content/site";
import { repoStats } from "@/lib/github";

function shortDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(
    new Date(iso),
  );
}

/** The thin bar above the masthead: where the work lives, and how it's moving (DECISIONS.md #46). */
export async function RepoBar() {
  const stats = await repoStats(BUILD.repo);
  const site = SITE.repoUrl?.replace("https://github.com/", "");

  return (
    <div className="repobar">
      <div className="wrap repobar-inner">
        {site && SITE.repoUrl ? (
          <>
            <a href={SITE.repoUrl}>{site}</a>
            <span className="repobar-pill">public</span>
            <span className="repobar-sep" aria-hidden="true">·</span>
          </>
        ) : null}
        <span className="repobar-wide">
          <span className="repobar-dim">first build</span> <a href={BUILD.repoUrl}>{BUILD.repo}</a>
        </span>
        <span className="repobar-pill repobar-wide">{BUILD.licence}</span>
        <span className="repobar-gap" />
        {stats.open !== null ? (
          <a href={`${BUILD.repoUrl}/issues`} className="repobar-stat">
            <span className="repobar-dim">issues</span> {stats.open} open
            {stats.closed !== null ? ` · ${stats.closed} closed` : ""}
          </a>
        ) : null}
        {stats.pushedAt ? (
          <span className="repobar-wide">
            <span className="repobar-dim">last push</span> {shortDate(stats.pushedAt)}
          </span>
        ) : null}
      </div>
    </div>
  );
}
