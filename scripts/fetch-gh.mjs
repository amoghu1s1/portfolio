// Fetch real GitHub data for amoghu1s1 at build time / on demand.
// Writes src/data/github.json (cached in the repo so builds work offline).
const USER = 'amoghu1s1';
import { writeFileSync } from 'node:fs';
const OUT = new URL('../src/data/github.json', import.meta.url);
const H = { 'User-Agent': 'portfolio-builder' };

async function j(url) {
  const r = await fetch(url, { headers: H });
  if (!r.ok) throw new Error(url + ' -> ' + r.status);
  return r.json();
}

try {
  const [user, repos] = await Promise.all([
    j(`https://api.github.com/users/${USER}`),
    j(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`),
  ]);

  const data = {
    fetched_at: new Date().toISOString(),
    user: {
      login: user.login,
      name: user.name || user.login,
      html_url: user.html_url,
      public_repos: user.public_repos,
      followers: user.followers,
      created_at: user.created_at,
      avatar: user.avatar_url,
    },
    repos: repos
      .filter((r) => !(r.fork && !r.source) && r.name !== USER) // skip pure forks + profile repo
      .map((r) => ({
        name: r.name,
        full_name: r.full_name,
        // Sanitize dashes so future fetches never reintroduce em/en dashes.
        description:
          r.description == null
            ? r.description
            : r.description.replace(/[\u2014\u2013]/g, ' - '),
        html_url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        archived: r.archived,
        fork: r.fork,
        pushed_at: r.pushed_at,
        created_at: r.created_at,
      })),
  };

  writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log('github.json written:', data.repos.length, 'repos;', data.user.public_repos, 'public total');
} catch (e) {
  console.error('fetch failed:', e.message);
  process.exit(1);
}
