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
