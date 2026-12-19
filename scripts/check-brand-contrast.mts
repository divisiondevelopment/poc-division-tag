import assert from "node:assert/strict";
import { brandVars, contrastRatio, parseHex } from "../src/lib/brand.ts";

// Texto sobre a cor da empresa: ≥ 4,5:1 nos dois extremos do gradiente do hero.
const cases: [string, "branco" | "primary"][] = [
  ["#174EBC", "branco"],
  ["#F5C518", "primary"],
  ["#0A1730", "branco"],
];
for (const [color, expected] of cases) {
  const v = brandVars(color)!;
  const text = parseHex(v["--color-on-brand"].includes("primary") ? "#0a1730" : "#ffffff")!;
  const start = contrastRatio(text, parseHex(v["--color-brand"])!);
  const end = contrastRatio(text, parseHex(v["--color-brand-deep"])!);
  console.log(`${color}: texto ${expected}, início ${start.toFixed(2)}:1, fim ${v["--color-brand-deep"]} ${end.toFixed(2)}:1`);
  assert.equal(v["--color-on-brand"].includes("primary") ? "primary" : "branco", expected);
  assert.ok(start >= 4.5 && end >= 4.5, `${color}: contraste abaixo de 4,5:1`);
}
assert.equal(brandVars(undefined), undefined);
assert.equal(brandVars("red; background: url(x)"), undefined);
console.log("check-brand-contrast OK");
