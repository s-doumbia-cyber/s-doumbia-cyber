# Fonts

Left empty on purpose — here's why.

GitHub sanitizes SVGs it embeds in a README: `@font-face` and any external font references are stripped, so a self-hosted Inter/JetBrains Mono file here would have **no effect** on how the banners/panels render on your profile. GitHub falls back to its own font stack no matter what `font-family` the SVG asks for.

Self-hosted font files only matter for the **portfolio website** (currently paused) — if/when that restarts, this is the right place for `Inter/` and `JetBrainsMono/` static font files, and `npm run rebrand`-style tooling isn't involved since a website would load them via CSS `@font-face` or `next/font` / Fontsource instead.
