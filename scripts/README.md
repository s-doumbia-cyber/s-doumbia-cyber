# Scripts

Build tooling for the asset library. Install once:

```bash
cd scripts
npm install
```

| Script | What it does | Needs |
|---|---|---|
| `npm run optimize` | Minifies every SVG under `assets/` with SVGO, prints size savings | — |
| `npm run optimize:check` | Same, but dry-run — fails if anything isn't optimized (used in CI, `build.yml`) | — |
| `npm run sync-certs` | Regenerates the stat cards in `assets/panels/certifications.svg` and `docs/certifications.md` from `config/certifications.json` | — |
| `npm run rebrand` | Dry-run preview of propagating `config/profile.json` (name/role/focus/etc.) across the banners. Add `-- --apply` to actually write | — |
| `npm run export-png` | Exports SVGs to PNG (2x scale) under `export/`, for places that don't render SVG (LinkedIn banner, slides) | — |
| `npm run stats` | Fetches live public GitHub stats and writes `config/stats-cache.json` | Works unauthenticated (60 req/hr) — set `GITHUB_TOKEN` env var for a higher limit |

## Notes

- `optimize-svg.js` was **not** run against the committed assets — the source files are kept human-readable/hand-editable on purpose. Run it yourself when you're ready to ship a minified copy.
- `sync-certs` only updates numbers/table rows. Adding or removing a certification badge in the SVG (position, color, ring) is still a manual edit — the badge layout needs a human eye.
- `generate-banner.js`'s replacement list is intentionally explicit (old string → profile.json field) per file, not a blind find-and-replace — see the comment at the top of the file for why.
