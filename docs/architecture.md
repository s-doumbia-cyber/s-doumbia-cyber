# Architecture

Overview of the profile repo itself (not the CyberLab — see [cyberlab.md](./cyberlab.md) for that).

- `README.md` — main profile, assembled from the assets below.
- `assets/banner/` — the dark/light hero banner (identity card + live dashboard).
- `assets/lab/` — CyberLab network diagram and related infrastructure visuals.
- `assets/icons/`, `assets/panels/`, `assets/dashboard/` — smaller SVG components for future README sections.
- `config/` — design tokens (colors, typography, layout) shared across the SVG assets, plus `profile.json` and `certifications.json` (single source of truth used by the scripts below).
- `scripts/` — build tooling: SVG optimization, cert-stat sync, rebrand helper, PNG export, live stats fetch. See `scripts/README.md`.
- `.github/workflows/` — automation (contribution snake, GitHub metrics, WakaTime, recent activity, CI validation).

*Status: living document — update as new sections/assets are added.*
