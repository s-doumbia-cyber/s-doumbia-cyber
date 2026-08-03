// Fetches basic public GitHub stats for the profile and writes them to
// config/stats-cache.json. Mostly useful as a sanity check / local preview
// of what the metrics.yml workflow will end up rendering, or as a data
// source if a future dashboard SVG wants real numbers instead of the
// illustrative ones currently baked into assets/dashboard/*.
//
// Uses the public REST API — works with no token (60 req/hour limit), or
// set GITHUB_TOKEN in the environment for a much higher limit:
//   GITHUB_TOKEN=ghp_xxx node update-stats.js
//
// Usage: node update-stats.js [github-username]

import { writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const username = process.argv[2] || "s-doumbia-cyber";
const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "cyber-operations-center-stats-script",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function getJSON(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`${url} → HTTP ${res.status} ${res.statusText}${!token ? " (tip: set GITHUB_TOKEN to raise the rate limit)" : ""}`);
  }
  return res.json();
}

async function main() {
  console.log(`Fetching public stats for ${username}...`);

  const user = await getJSON(`https://api.github.com/users/${username}`);
  const repos = await getJSON(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`);

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const languages = {};
  for (const r of repos) {
    if (r.language) languages[r.language] = (languages[r.language] ?? 0) + 1;
  }
  const topLanguages = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, repoCount]) => ({ name, repoCount }));

  const snapshot = {
    fetchedAt: new Date().toISOString(),
    username,
    followers: user.followers,
    following: user.following,
    publicRepos: user.public_repos,
    totalStars,
    topLanguages,
  };

  const outPath = path.join(ROOT, "config/stats-cache.json");
  await writeFile(outPath, JSON.stringify(snapshot, null, 2) + "\n", "utf8");

  console.log(`\n${user.followers} followers · ${user.public_repos} public repos · ${totalStars} total stars`);
  console.log("Top languages:", topLanguages.map((l) => `${l.name} (${l.repoCount})`).join(", ") || "none detected");
  console.log(`\nWritten to ${path.relative(ROOT, outPath)}`);
}

main().catch((err) => {
  console.error("✗", err.message);
  process.exitCode = 1;
});
