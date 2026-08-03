// Minifies every SVG under ../assets with SVGO, preserving the bits our
// design system depends on (viewBox, animate/animateMotion/animateTransform,
// inline <style>, ids used by url(#...) references).
//
// Usage:
//   node optimize-svg.js          # optimize in place, print size savings
//   node optimize-svg.js --check  # dry run — fail (exit 1) if any file
//                                  # would change, without writing anything.
//                                  # Used by .github/workflows/build.yml.

import { optimize } from "svgo";
import { readFile, writeFile } from "node:fs/promises";
import { glob } from "node:fs/promises";
import path from "node:path";

const ASSETS_DIR = path.resolve(import.meta.dirname, "..", "assets");
const CHECK_ONLY = process.argv.includes("--check");

const svgoConfig = {
  multipass: true,
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          // Never touch animation elements or the ids they/url() depend on.
          removeViewBox: false,
          cleanupIds: false,
          removeUselessDefs: false,
          removeUnknownsAndDefaults: {
            keepDataAttrs: false,
            keepAriaAttrs: true,
          },
        },
      },
    },
  ],
};

async function main() {
  const files = [];
  for await (const entry of glob("**/*.svg", { cwd: ASSETS_DIR })) {
    files.push(path.join(ASSETS_DIR, entry));
  }

  if (files.length === 0) {
    console.log("No SVGs found under", ASSETS_DIR);
    return;
  }

  let changed = 0;
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const original = await readFile(file, "utf8");
    let result;
    try {
      result = optimize(original, { path: file, ...svgoConfig });
    } catch (err) {
      console.error(`✗ ${path.relative(ASSETS_DIR, file)} — SVGO failed to parse: ${err.message}`);
      process.exitCode = 1;
      continue;
    }

    const before = Buffer.byteLength(original, "utf8");
    const after = Buffer.byteLength(result.data, "utf8");
    totalBefore += before;
    totalAfter += after;

    if (result.data !== original) {
      changed++;
      const savedPct = (((before - after) / before) * 100).toFixed(1);
      console.log(`~ ${path.relative(ASSETS_DIR, file)}  ${before}B → ${after}B  (-${savedPct}%)`);
      if (!CHECK_ONLY) {
        await writeFile(file, result.data, "utf8");
      }
    }
  }

  console.log(`\n${files.length} SVG(s) scanned, ${changed} would ${CHECK_ONLY ? "change" : "were optimized"}.`);
  if (totalBefore > 0) {
    console.log(`Total: ${totalBefore}B → ${totalAfter}B`);
  }

  if (CHECK_ONLY && changed > 0) {
    console.error(`\n✗ ${changed} file(s) are not optimized. Run "npm run optimize" locally and commit the result.`);
    process.exitCode = 1;
  }
}

main();
