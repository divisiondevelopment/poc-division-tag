import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DEFAULT_PALETTE } from "@/lib/palette";

/** Nomes das paletas, lidos dos blocos [data-palette="…"] de globals.css (uma paleta nova = um bloco novo). */
export function listPalettes(): string[] {
  try {
    const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
    const names = [...css.matchAll(/\[data-palette="([a-z0-9-]+)"\]\s*\{/g)].map((m) => m[1]);
    if (names.length) return names;
  } catch {
    // sem acesso ao arquivo em produção: só o padrão
  }
  return [DEFAULT_PALETTE];
}
