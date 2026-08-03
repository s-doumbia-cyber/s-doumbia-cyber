// Regenerates the derived bits of the cert roadmap from a single source of
// truth (../config/certifications.json), instead of hand-editing counts in
// two places and letting them drift — which is exactly the bug we fixed by
// hand last time (certifications.svg said things the roadmap didn't match).
//
// Updates:
//   - assets/panels/certifications.svg  (the three stat cards: Completed /
//     In Progress / Planned)
//   - docs/certifications.md            (the markdown table)
//
// It does NOT touch the badge row layout (positions/colors) in the SVG —
// adding or removing a certification is still a manual edit of the SVG
// (badge geometry needs a human eye), this script only keeps the *numbers*
// honest afterwards.
//
// Usage: node build-readme.js

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const certs = JSON.parse(await readFile(path.join(ROOT, "config/certifications.json"), "utf8"));

const counts = certs.reduce(
  (acc, c) => {
    acc[c.status] = (acc[c.status] ?? 0) + 1;
    return acc;
  },
  { done: 0, active: 0, planned: 0 }
);

// ---- 1. certifications.svg stat cards ----------------------------------
const svgPath = path.join(ROOT, "assets/panels/certifications.svg");
let svg = await readFile(svgPath, "utf8");

svg = svg.replace(
  /(fill="#4ADE80" font-size="30"[^>]*>)\d+(<\/text>)/,
  `$1${counts.done}$2`
);
svg = svg.replace(
  /(fill="#FBBF24" font-size="30"[^>]*>)\d+(<\/text>)/,
  `$1${counts.active}$2`
);
svg = svg.replace(
  /(fill="#5E738A" font-size="30"[^>]*>)\d+(<\/text>)/,
  `$1${counts.planned}$2`
);

await writeFile(svgPath, svg, "utf8");
console.log(`assets/panels/certifications.svg — Completed:${counts.done} In Progress:${counts.active} Planned:${counts.planned}`);

// ---- 2. docs/certifications.md ------------------------------------------
const statusLabel = { done: "✅ Completed", active: "🚧 In progress", planned: "📍 Planned" };
const rows = certs
  .map((c) => `| ${c.name} | ${c.vendor} | ${statusLabel[c.status]} |`)
  .join("\n");

const md = `# Certifications

Generated from \`config/certifications.json\` — edit that file, then run \`npm run sync-certs\`, don't edit this table by hand.

| Certification | Vendor / Body | Status |
|---|---|---|
${rows}

Drop certificate PDFs/images into \`certifications/<Vendor>/\` as they're earned.
`;

await writeFile(path.join(ROOT, "docs/certifications.md"), md, "utf8");
console.log("docs/certifications.md — regenerated");
