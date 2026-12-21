// Guarda dos raios (DESIGN.md, "Raios e bordas"): só chip, tile, card, hero e full.
// Falha, listando arquivo e linha, ao achar rounded-[..], rounded-sm/md/lg/xl/2xl/3xl, rounded-none/xs
// ou border-radius com valor fora dos tokens.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "src";
const TW_RADIUS = /^rounded(?:-(?:[tbrlse]|tl|tr|bl|br|ss|se|es|ee))?(?:-(.+))?$/;
const OK_TOKENS = new Set(["chip", "tile", "card", "hero", "full"]);
const CSS_RADIUS = /border(?:-[a-z]+)*-radius\s*:\s*(.*?)(?:;|$)/;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

const problems = [];

for (const file of walk(ROOT)) {
  if (!/\.(tsx|ts|css)$/.test(file)) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (file.endsWith(".css")) {
        const m = CSS_RADIUS.exec(line);
        if (m && !/^(0|inherit|var\(--radius-(chip|tile|card|hero)\)|9999px)$/.test(m[1].trim())) {
          problems.push(`${file}:${i + 1}: ${line.trim()}`);
        }
        return;
      }
      for (const word of line.split(/[\s"'`{}]+/)) {
        const util = word.slice(word.lastIndexOf(":") + 1);
        const m = TW_RADIUS.exec(util);
        if (!m) continue;
        if (m[1] === undefined) problems.push(`${file}:${i + 1}: ${word}`);
        else if (!OK_TOKENS.has(m[1])) problems.push(`${file}:${i + 1}: ${word}`);
      }
    });
}

if (problems.length) {
  console.error("Raios fora dos tokens:\n" + problems.map((p) => "  " + p).join("\n"));
  process.exit(1);
}
console.log("check:radius OK");
