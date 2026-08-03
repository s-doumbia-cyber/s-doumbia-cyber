# Banner Assets

- `dark.svg` / `light.svg` — the profile banner, auto-switching with GitHub's `#gh-dark-mode-only` / `#gh-light-mode-only` anchors. Referenced from the root `README.md`.
- `portrait.png` — the cropped source portrait. It's already embedded as base64 inside both SVGs (so the banners render standalone with no missing-image risk), but the file is kept here in case the banner needs to be regenerated or the photo reused elsewhere (e.g. LinkedIn, other assets).

To swap the photo: replace `portrait.png`, re-run the crop/encode step, and paste the new base64 string into the `<image href="data:image/jpeg;base64,...">` tag in both SVGs.
