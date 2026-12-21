// Guarda do grid de 4 (docs/design/espacamento.md):
// falha, listando arquivo e linha, se houver espaçamento fora da escala do design system.
//  - CSS: margin/padding/gap com px literal (0 é permitido; var(--…) e demais tokens, sim).
//  - TSX: utilitários Tailwind de espaçamento (margin, padding, gap, space) fora da escala
//    (0, 1, 2, 3, 4, 5, 6, 8, 10, 14 = 0, 4, 8, 12, 16, 20, 24, 32, 40, 56 px) e dos tokens "screen" (20 px) e
//    "gutter" (80 px, vão entre cartões do Modo Evento). Valores arbitrários ([..]) só com env(safe-area-inset-…).
//  - Pastas: components/profile, components/ui e components/event.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src/components/profile", "src/components/ui", "src/components/event"];
const CSS_PROP = /^\s*(margin|padding|gap|row-gap|column-gap)(-[a-z]+)*\s*:(.*)$/;
const TW_SPACING =
  /^-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)-(.+)$/;
const SCALE = new Set(["auto", "0", "1", "2", "3", "4", "5", "6", "8", "10", "14", "screen", "gutter"]);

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
          // valor arbitrário ([..]) só com env(safe-area-…): o resto tem de estar na escala
          const ok = v.startsWith("[") ? /env\(safe-area-inset-/.test(v) : SCALE.has(v);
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
