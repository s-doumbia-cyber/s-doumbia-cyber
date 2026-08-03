# Setup

## Repo name — this one matters

GitHub has a special rule: a repo named **exactly** your username (here,
`s-doumbia-cyber`) auto-displays its README on your profile page
(`github.com/s-doumbia-cyber`). That's the whole point of this repo now
that everything lives in one place — so it needs to be named `s-doumbia-cyber`,
not `Cyber-Operations-Center`.

If it isn't already: **Settings → Repository name → rename to `s-doumbia-cyber`**.
(GitHub only allows one repo like this per account — delete/rename any
existing `s-doumbia-cyber` repo first if you have one.)

## What runs automatically

Two workflows, both zero-config, both already set up:
- **`snake.yml`** — regenerates the contribution snake graphic every 12h. First run happens automatically after your first push to `main`.
- **`build.yml`** — validates every SVG and every local image link in README.md on every push. Just CI hygiene, doesn't touch the README.

Check the **Actions** tab to confirm both have a green check after your first push. Nothing else to configure — no secrets, no manual trigger needed.

## If you want more later

`metrics.yml`, `profile-summary.yml`, `wakatime.yml`, `activity.yml` are archived in `archive/old-assets/workflows/` — they worked, they were just dropped in the v3.0 consolidation (see CHANGELOG.md) to keep the profile lightweight and low-maintenance. Drop any of them back into `.github/workflows/` if you change your mind — each file has its required secret documented in a comment at the top.
