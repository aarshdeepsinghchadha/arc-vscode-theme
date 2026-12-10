import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const outDir = join(here, "out");
const converter = process.argv[2] && resolve(process.argv[2]);

if (!converter) {
  console.error("Usage: node vs2022/convert.mjs <path to ThemeConverter executable>");
  process.exit(1);
}

const variants = [
  { source: "arc-light-color-theme.json", name: "ARC Light", file: "arc-light.pkgdef", guid: "{00c84e58-86d3-421f-97dd-a1a0fb754377}" },
  { source: "arc-dark-color-theme.json", name: "ARC Dark", file: "arc-dark.pkgdef", guid: "{1c9e643e-2cab-4dbd-ab92-521be52fb3fa}" },
  { source: "arc-paper-color-theme.json", name: "ARC Paper", file: "arc-paper.pkgdef", guid: "{1b9ffb00-f07f-4e3e-9001-deb75a21ff82}" },
  { source: "arc-glacier-color-theme.json", name: "ARC Glacier", file: "arc-glacier.pkgdef", guid: "{70789cee-4056-4a2d-8178-46f9de88a377}" },
  { source: "arc-lilac-color-theme.json", name: "ARC Lilac", file: "arc-lilac.pkgdef", guid: "{86f7347c-9516-4302-bf6d-03ec84bb21b7}" },
  { source: "arc-ember-color-theme.json", name: "ARC Ember", file: "arc-ember.pkgdef", guid: "{c664b645-295d-495c-85cd-53f56ce157b2}" },
  { source: "arc-dusk-color-theme.json", name: "ARC Dusk", file: "arc-dusk.pkgdef", guid: "{79c25820-2615-4707-9390-d44a2f100930}" },
  { source: "arc-tide-color-theme.json", name: "ARC Tide", file: "arc-tide.pkgdef", guid: "{9c4288e7-8351-4fc8-95fa-3bdf8933cbaf}" },
  { source: "arc-ink-color-theme.json", name: "ARC Ink", file: "arc-ink.pkgdef", guid: "{aef1edab-72d5-471b-88f1-a079a3e5edca}" },
  { source: "arc-graphite-color-theme.json", name: "ARC Graphite", file: "arc-graphite.pkgdef", guid: "{1ac19548-56b6-4c5e-ab86-00f005e5605d}" },
];

export function pinThemeGuid(pkgdef, guid) {
  const match = pkgdef.match(/\$RootKey\$\\Themes\\(\{[0-9a-fA-F-]{36}\})/);
  if (!match) throw new Error("Theme GUID not found in pkgdef");
  return pkgdef.split(match[1]).join(guid);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(outDir, { recursive: true });
  const work = mkdtempSync(join(tmpdir(), "arc-vs-"));
  try {
    for (const v of variants) {
      const input = join(work, `${v.name}.json`);
      copyFileSync(join(root, "themes", v.source), input);
      execFileSync(converter, ["-i", input, "-o", work], { stdio: "inherit", cwd: dirname(converter) });
      const pkgdef = readFileSync(join(work, `${v.name}.pkgdef`), "utf8");
      writeFileSync(join(outDir, v.file), pinThemeGuid(pkgdef, v.guid), "utf8");
      console.log(`${v.name} -> vs2022/out/${v.file}`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
