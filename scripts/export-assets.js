// Batch-exports SVGs to PNG for places that don't render SVG (LinkedIn
// banner, slide decks, etc.) — GitHub itself needs the .svg originals,
// this is only for reuse elsewhere.
//
// Usage:
//   node export-assets.js                          # exports assets/banner/*.svg
//   node export-assets.js assets/panels             # exports one folder
//   node export-assets.js assets/banner/dark.svg    # exports one file
//
// Output goes to export/<same relative path>.png at 2x the SVG's declared
// width (crisp on retina displays without being huge).

import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";
import { glob } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "export");
const SCALE = 2;

const arg = process.argv[2];
const target = arg ? path.join(ROOT, arg) : path.join(ROOT, "assets/banner");

function widthOf(svgText) {
  const m = svgText.match(/width="(\d+(\.\d+)?)"/);
  return m ? Math.round(parseFloat(m[1])) : 1200;
}

async function exportOne(absPath) {
  const svgText = await readFile(absPath, "utf8");
  const width = widthOf(svgText) * SCALE;

  const relPath = path.relative(ROOT, absPath);
  const outPath = path.join(OUT_DIR, relPath.replace(/\.svg$/, ".png"));
  await mkdir(path.dirname(outPath), { recursive: true });

  await sharp(Buffer.from(svgText), { density: 96 * SCALE })
    .resize({ width })
    .png()
    .toFile(outPath);

  console.log(`✓ ${relPath} → ${path.relative(ROOT, outPath)}`);
}

async function main() {
  const stat = await import("node:fs/promises").then((fs) => fs.stat(target).catch(() => null));

  if (stat?.isFile()) {
    await exportOne(target);
    return;
  }

  let count = 0;
  for await (const entry of glob("**/*.svg", { cwd: target })) {
    await exportOne(path.join(target, entry));
    count++;
  }
  if (count === 0) {
    console.warn(`No SVGs found under ${path.relative(ROOT, target)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
