# Changelog

## v3.0 — 2026-08-03 — Consolidation
- **Decision: one surface, not three.** Dropped the separate Cyber-Operations-Center repo and portfolio website plans. Everything lives in this one profile README now — the goal is "understand who I am before even seeing my projects," which only works if it's all in the first thing people see.
- README rewritten from scratch: short bio, CyberLab status (linked, not embedded), one certifications visual, real featured projects as a table, stack badges, GitHub stats, contribution snake, contact.
- Archived (not deleted) to `archive/old-assets/`: the 8 extra panels (mission, philosophy, offensive, defensive, cloud, roadmap, timeline, projects, skills), all 7 `assets/dashboard/*.svg`, and 4 workflows (`metrics.yml`, `profile-summary.yml`, `wakatime.yml`, `activity.yml`) — these were more "explore 10 things" than "understand me in one scroll," and 2 of them needed secrets/tokens never set up.
- Kept: banners (dark/light), `certifications.svg`, `CyberLab.svg` (linked), `snake.yml`, `build.yml`, all icons/animations (unused for now, kept as a component library), scripts/ and config/ (still valid if this ever grows again).

# Changelog

## v2.5 — 2026-08-03
- `assets/panels/philosophy.svg`: replaced with the flat single-row version with chevron connectors and a "Right now" focus callout (final choice over the earlier serpentine layout)
- `assets/panels/roadmap.svg`: rebuilt — added a per-milestone description line, a "2 of 7 complete" summary line, and a "Right now" focus callout to fill what was mostly empty canvas. Considered a world-map background first; dropped it since the roadmap tracks skill milestones, not geography, so it wouldn't have connected to the content — would've read as decoration.
- `README.md`: fixed the hardcoded `s-doumbia-cyber/s-doumbia-cyber` repo references (contribution-snake URLs, last-commit badge) to match the real repo, `s-doumbia-cyber/Cyber-Operations-Center`
- Added `SETUP.md` — step-by-step first-run guide: where the Actions tab is, which workflows need a manual first trigger vs. run automatically, how to create `METRICS_TOKEN`/`WAKATIME_API_KEY`, and the profile-repo naming decision (this repo's name doesn't match the account name, so it won't auto-appear on the GitHub profile page — documented both options)

## v2.4 — 2026-08-03
- Fixed a branch-divergence bug: a previous export had lost the entire v2.3 scaffold (5 of 6 workflows, all of `scripts/`, `config/profile.json` + `certifications.json`, `assets/images/`, and every `projects/`/`certifications/`/`writeups/` README stub had reverted to bare `.gitkeep`). Restored all of it and reconciled with the newer README/visual work below.
- `README.md`: replaced every remaining text block (Security Philosophy, Current Mission, Infrastructure table, Tactical Capabilities, Featured Projects, Certifications, Current Objectives) with the matching `assets/panels/*.svg` visuals
- `assets/lab/CyberLab.svg`: fixed a real layout bug (Live Telemetry panel overlapping the title, footer credit overlapping REMnux/Wazuh) by rebuilding as a LAN/DMZ zone architecture diagram
- `assets/panels/philosophy.svg`: redesigned as a two-row serpentine flow (was a single flat row with a lot of dead space)
- `assets/panels/certifications.svg`: added provider tags, a progress-colored connector, stat cards, and a "current focus" callout (was 7 bare circles with empty space)
- `assets/panels/mission.svg`: new — Current Mission as three icon cards instead of a text block
- **Known issues to verify before publishing** (not fixed automatically, need your input):
  - `README.md` line ~214/226: the contribution-snake image URLs and the `last-commit` badge hardcode `s-doumbia-cyber/s-doumbia-cyber` as the repo. This is only correct if this project is published in the special profile repo (`github.com/s-doumbia-cyber/s-doumbia-cyber`). If it lives in a differently-named repo, update those two lines to match.
  - `.github/workflows/activity.yml` and `wakatime.yml` need `<!--START_SECTION:activity-->`/`<!--END_SECTION:activity-->` and `<!--START_SECTION:waka-->`/`<!--END_SECTION:waka-->` markers in README.md to have somewhere to inject into — added below in this same pass.
  - `metrics.yml`/`profile-summary.yml` output files were never referenced anywhere in README.md — added an image row for both under Development Analytics.

## v2.3 — 2026-08-02
- `.github/workflows/`: added `metrics.yml`, `profile-summary.yml`, `wakatime.yml`, `activity.yml`, `build.yml` (all verified against upstream docs; secrets required are documented inline in each file)
- `scripts/`: added real, tested tooling — `optimize-svg.js` (SVGO + CI check), `build-readme.js` (syncs cert stats from `config/certifications.json`, fixes the exact kind of drift we hit by hand), `generate-banner.js` (safe explicit rebrand tool), `export-assets.js` (SVG→PNG for LinkedIn/slides), `update-stats.js` (live GitHub stats fetch)
- `config/`: added `profile.json` and `certifications.json` as single sources of truth for the scripts above
- `assets/images/`: added `favicon.svg` and `logo.svg`
- `assets/fonts/`: documented why it's intentionally empty (GitHub strips `@font-face` from embedded SVGs — only matters for the paused website)
- Filled in real README stubs (not bare `.gitkeep`) across all `projects/`, `certifications/`, `writeups/` subfolders

## v2.2 — 2026-08-02
- Added the full icon set (20 icons in `assets/icons/`) — CyberLab, Firewall, Router, Active Directory, Windows, Linux, Azure, Entra, Docker, Kubernetes, GitHub, Wazuh, Security Onion, REMnux, Malware, Detection, Threat, Cloud, Red Team, Blue Team
- Added the reusable animation component library in `assets/animations/` (pulse, radar, typing, scan, loading, globe, terminal, packet-flow)
- Added all 8 README panels in `assets/panels/` (offensive, defensive, cloud, roadmap, timeline, projects, certifications, skills)
- Added the `assets/dashboard/` set (system-status, telemetry, threat-map, network-topology, attack-flow, detection-pipeline, enterprise-stack)
- Validated every SVG in the repo renders without XML errors (46/46)
- Moved `docs/changelog.md` to root `CHANGELOG.md` per the project spec

## v2.1 — 2026-08-02
- Merged the three README drafts (v1.0 base, v1.1 widgets, v2.0 header) into one file
- Fixed overlapping text in the dark and light banners
- Embedded the real portrait photo (base64) in both banners
- Added `assets/lab/CyberLab.svg` (home lab architecture diagram)
- Added the "Command Center" infrastructure status section
- Filled in real account info (GitHub, LinkedIn, email) and corrected CyberLab/cert statuses to match actual progress
- Scaffolded the full repo structure (`.github/`, `docs/`, `projects/`, `certifications/`, `writeups/`, `scripts/`, `config/`, `output/`, `archive/`)

## v1.0
- Initial banner + README drafts

---

**Not yet built:**
- Portfolio website (React/Vite/Tailwind, separate `portfolio/` deliverable — see its own repo/zip)
- Real content in `projects/`, `certifications/`, `writeups/` beyond the README stubs (fill in as each is finished)
- `metrics.yml`/`profile-summary.yml` need a `METRICS_TOKEN` repo secret; `wakatime.yml` needs `WAKATIME_API_KEY` — neither will run until those are added under Settings → Secrets and variables → Actions
