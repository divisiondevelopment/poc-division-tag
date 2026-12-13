// Guarda do sistema de espaçamento (docs/design/espacamento.md):
// falha, listando arquivo e linha, se houver valor de espaçamento fora dos tokens nos perfis.
//  - CSS: margin/padding/gap com px literal (0 é permitido; var(--space-*) e demais tokens, sim).
//    A definição dos tokens (propriedades personalizadas, "--x: 12px") não é verificada.
//  - TSX: utilitários Tailwind de espaçamento com valor arbitrário em px ou fora da escala
//    (0, 1, 2, 3, 4, 5, 6, 8, 10, 12 = 0, 4, 8, 12, 16, 20, 24, 32, 40, 48 px).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src/components/profile", "src/components/badge"];
const CSS_PROP = /^\s*(margin|padding|gap|row-gap|column-gap)(-[a-z]+)*\s*:(.*)$/;
const TW_SPACING =
  /^-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)-(.+)$/;
const SCALE = new Set(["auto", "0", "1", "2", "3", "4", "5", "6", "8", "10", "12"]);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

const problems = [];

for (const root of roots) {
  for (const file of walk(root)) {
    const lines = readFileSync(file, "utf8").split("\n");

    if (file.endsWith(".css")) {
      lines.forEach((line, i) => {
        const m = CSS_PROP.exec(line);
        if (!m) return;
        const value = m[3].replace(/\/\*.*?\*\//g, "").replace(/var\([^)]*\)/g, "");
        const literals = value.match(/-?\d*\.?\d+px/g) ?? [];
        if (literals.some((l) => parseFloat(l) !== 0)) problems.push(`${file}:${i + 1}: ${line.trim()}`);
      });
    } else if (file.endsWith(".tsx")) {
      lines.forEach((line, i) => {
        // palavras entre aspas/crases/espaços; tira as variantes ("lg:", "hover:") antes do utilitário
        for (const word of line.split(/[\s"'`{}]+/)) {
          const util = word.slice(word.lastIndexOf(":") + 1);
          const m = TW_SPACING.exec(util);
          if (!m) continue;
          const v = m[1];
          const ok = v.startsWith("[")
            ? /^\[(?:var\(|calc\()/.test(v) && !/\d+px/.test(v.replace(/var\([^)]*\)/g, ""))
            : SCALE.has(v);
          if (!ok) problems.push(`${file}:${i + 1}: ${word}`);
        }
      });
    }
  }
}

if (problems.length) {
  console.error("Espaçamento fora dos tokens:\n" + problems.map((p) => "  " + p).join("\n"));
  process.exit(1);
}
console.log("check:spacing OK");
