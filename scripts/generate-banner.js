// Propagates the fields in ../config/profile.json across the SVGs that
// display them, so a name/role/tagline change doesn't mean hunting through
// a dozen files by hand.
//
// Deliberately NOT a generic "replace everywhere" tool: each target file
// has an explicit list of (old literal -> profile.json field) pairs below.
// That's more typing up front, but it means the script can never touch text
// it doesn't recognize, which matters for hand-tuned SVGs like these.
//
// Usage:
//   node generate-banner.js          # dry run — prints what WOULD change
//   node generate-banner.js --apply  # actually writes the files

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const APPLY = process.argv.includes("--apply");

const profile = JSON.parse(await readFile(path.join(ROOT, "config/profile.json"), "utf8"));

/** @type {{file: string, replacements: [string, string][]}[]} */
const targets = [
  {
    file: "assets/banner/dark.svg",
    replacements: [
      ["Souleymane Doumbia", profile.name],
      ["Cybersecurity Student", profile.role],
      ["Red Team × Blue Team", profile.focus],
      ["Cloud Security", profile.specialization],
    ],
  },
  {
    file: "assets/banner/light.svg",
    replacements: [
      ["Souleymane Doumbia", profile.name],
      ["Cybersecurity Student", profile.role],
      ["Red Team × Blue Team", profile.focus],
      ["Cloud Security", profile.specialization],
    ],
  },
  {
    file: "assets/panels/mission.svg",
    replacements: [
      ["Red Team ×", profile.focus.split(" × ")[0] + " ×"], // guard rail, see README
    ],
  },
];

async function run() {
  let anyChange = false;

  for (const target of targets) {
    const filePath = path.join(ROOT, target.file);
    let content;
    try {
      content = await readFile(filePath, "utf8");
    } catch {
      console.warn(`⚠ skipped (not found): ${target.file}`);
      continue;
    }

    let updated = content;
    const changesForFile = [];
    for (const [oldText, newText] of target.replacements) {
      if (oldText === newText) continue;
      if (updated.includes(oldText)) {
        updated = updated.split(oldText).join(newText);
        changesForFile.push(`"${oldText}" → "${newText}"`);
      }
    }

    if (changesForFile.length > 0) {
      anyChange = true;
      console.log(`\n${target.file}:`);
      changesForFile.forEach((c) => console.log(`  ${c}`));
      if (APPLY) {
        await writeFile(filePath, updated, "utf8");
      }
    }
  }

  if (!anyChange) {
    console.log("Nothing to update — every file already matches config/profile.json.");
    return;
  }

  console.log(APPLY ? "\n✓ Files written." : "\nDry run only — re-run with --apply to write these changes.");
}

run();
