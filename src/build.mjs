import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { variants } from "./palette.mjs";
import { buildTheme } from "./theme.mjs";
import { checkTheme } from "./contrast.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "themes");
const checkOnly = process.argv.includes("--check");
const verbose = process.argv.includes("--verbose");

mkdirSync(outDir, { recursive: true });

let failures = 0;
for (const { file, palette } of variants) {
  const theme = buildTheme(palette);
  const results = checkTheme(theme, palette);
  const failed = results.filter((r) => r.ratio < r.min);
  failures += failed.length;

  console.log(`\n${palette.name}: ${results.length - failed.length}/${results.length} contrast checks pass`);
  for (const r of verbose ? results : failed) {
    const mark = r.ratio < r.min ? "FAIL" : "ok  ";
    console.log(`  ${mark} ${r.ratio.toFixed(2).padStart(5)}:1 (min ${r.min})  ${r.label}  ${r.fg} on ${r.bg}`);
  }

  if (!checkOnly) writeFileSync(join(outDir, file), JSON.stringify(theme, null, 2) + "\n");
}

if (failures > 0) {
  console.error(`\n${failures} contrast check(s) failed.`);
  process.exit(1);
}
console.log("\nAll contrast checks pass.");
