import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { brandVars, contrastRatio, meshColors, parseHex } from "../src/lib/brand.ts";
import { COVER_GROUPS, COVER_PRESETS } from "../src/lib/cover-presets.ts";

// Paletas lidas de globals.css ([data-palette="…"]): cada uma é testada.
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const palettes: Record<string, Record<string, string>> = {};
for (const m of css.matchAll(/\[data-palette="([a-z0-9-]+)"\]\s*\{([^}]*)\}/g)) {
  palettes[m[1]] = Object.fromEntries([...m[2].matchAll(/--pal-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((d) => [d[1], d[2]]));
}
assert.ok(Object.keys(palettes).length >= 2, "esperava ao menos 2 paletas em globals.css");

const rgb = (hex: string) => parseHex(hex)!;

// 1) Cor padrão de cada paleta: on-accent sobre accent e sobre accent-deep (hero e botão) ≥ 4,5:1.
for (const [name, c] of Object.entries(palettes)) {
  const start = contrastRatio(rgb(c["on-accent"]), rgb(c.accent));
  const end = contrastRatio(rgb(c["on-accent"]), rgb(c["accent-deep"]));
  console.log(`[${name}] padrão ${c.accent}: texto ${c["on-accent"]}, início ${start.toFixed(2)}:1, fim ${c["accent-deep"]} ${end.toFixed(2)}:1`);
  assert.ok(start >= 4.5 && end >= 4.5, `${name}: on-accent abaixo de 4,5:1`);
  // mesh da capa: --pal-mesh-1…4 do globals.css devem ser exatamente meshColors(accent).
  const expected = meshColors(c.accent)!;
  const actual = [1, 2, 3, 4].map((i) => c[`mesh-${i}`]?.toLowerCase());
  console.log(`[${name}] mesh ${actual.join(" ")}`);
  assert.deepEqual(actual, expected, `${name}: --pal-mesh-* desatualizado; esperado ${expected.join(" ")}`);
  // accent-on-dark: ícone e destaque sobre fundo escuro (primary), mínimo 3:1.
  const dark = contrastRatio(rgb(c["accent-on-dark"]), rgb(c.primary));
  console.log(`[${name}] accent-on-dark ${c["accent-on-dark"]} sobre primary ${c.primary}: ${dark.toFixed(2)}:1`);
  assert.ok(dark >= 3, `${name}: accent-on-dark sobre primary = ${dark.toFixed(2)}:1 (mínimo 3:1)`);
  // accent-text é o texto/ícone de destaque sobre fundo claro: precisa passar em bg, surface e surface-tint.
  for (const bg of ["#ffffff", c.surface, c["surface-tint"]]) {
    const r = contrastRatio(rgb(c["accent-text"]), rgb(bg));
    assert.ok(r >= 4.5, `${name}: accent-text sobre ${bg} = ${r.toFixed(2)}:1`);
  }
}

// 2) Cor da empresa (brandColor): texto escolhido por contraste, ≥ 4,5:1 nos dois extremos, em cada paleta.
const cases: [string, "branco" | "primary"][] = [
  ["#C4F24A", "primary"],
  ["#174EBC", "branco"],
  ["#0A1730", "branco"],
];
for (const [name, c] of Object.entries(palettes)) {
  for (const [color, expected] of cases) {
    const v = brandVars(color, c.primary)!;
    const isPrimary = v["--color-on-brand"].includes("primary");
    const text = rgb(isPrimary ? c.primary : "#ffffff");
    const start = contrastRatio(text, rgb(v["--color-brand"]));
    const end = contrastRatio(text, rgb(v["--color-brand-deep"]));
    console.log(`[${name}] ${color}: texto ${expected}, início ${start.toFixed(2)}:1, fim ${v["--color-brand-deep"]} ${end.toFixed(2)}:1`);
    assert.equal(isPrimary ? "primary" : "branco", expected);
    assert.ok(start >= 4.5 && end >= 4.5, `${name} ${color}: contraste abaixo de 4,5:1`);
  }
}
// Presets de capa: cores válidas, 2–3 cores nos lineares, 3–4 nos mesh, grupos conhecidos.
const groups = new Set(COVER_GROUPS.map((g) => g.id));
let linear = 0;
for (const [key, p] of Object.entries(COVER_PRESETS)) {
  assert.ok(groups.has(p.group), `${key}: grupo desconhecido`);
  assert.ok(p.colors.every((c) => parseHex(c)), `${key}: cor inválida`);
  if (p.type === "linear") {
    linear++;
    assert.ok(p.colors.length >= 2 && p.colors.length <= 3, `${key}: linear precisa de 2 ou 3 cores`);
    if (p.light?.opacity !== undefined) assert.ok(p.light.opacity >= 0.4 && p.light.opacity <= 0.6, `${key}: luz fora de 40–60%`);
  } else assert.ok(p.colors.length >= 3 && p.colors.length <= 4, `${key}: mesh precisa de 3 ou 4 cores`);
}
console.log(`presets de capa: ${Object.keys(COVER_PRESETS).length} (${linear} lineares)`);
assert.equal(brandVars(undefined), undefined);
assert.equal(brandVars("red; background: url(x)"), undefined);
console.log("check-brand-contrast OK");
