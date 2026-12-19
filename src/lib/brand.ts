// Cor da empresa (slot --color-brand): escolhe o texto por contraste (WCAG) e deriva o fim do gradiente.

// Espelham os tokens `primary` e `bg` de globals.css (aqui precisam ser números para calcular a luminância).
const PRIMARY = "#121411";
const WHITE = "#ffffff";
const MIN_CONTRAST = 4.5;

type Rgb = [number, number, number];

export function parseHex(hex: string): Rgb | null {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
}

const toHex = (rgb: Rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

/** Luminância relativa (WCAG 2.x). */
export function luminance([r, g, b]: Rgb): number {
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Texto sobre a cor: branco se der 4,5:1; senão `primary` se der; senão o de maior contraste. */
export function onBrandColor(brand: Rgb, primary: string = PRIMARY): "bg" | "primary" {
  const white = contrastRatio(parseHex(WHITE)!, brand);
  if (white >= MIN_CONTRAST) return "bg";
  const dark = contrastRatio(parseHex(primary)!, brand);
  return dark >= MIN_CONTRAST || dark > white ? "primary" : "bg";
}

const mixBlack = (rgb: Rgb, amount: number): Rgb => rgb.map((v) => v * (1 - amount)) as Rgb;

/**
 * Variáveis CSS para a cor da empresa: --color-brand, --color-brand-deep (fim do gradiente, versão escura)
 * e --color-on-brand (texto). Sem cor, ou com valor inválido, vale o padrão de globals.css.
 */
export function brandVars(brandColor?: string, primary: string = PRIMARY): Record<string, string> | undefined {
  const brand = brandColor ? parseHex(brandColor) : null;
  if (!brand) return undefined;

  const on = onBrandColor(brand, primary);
  const text = parseHex(on === "bg" ? WHITE : primary)!;

  // Escurece até 28% e recua se o texto deixar de ter 4,5:1 no fim do gradiente.
  let amount = 0.28;
  while (amount > 0 && contrastRatio(text, mixBlack(brand, amount)) < Math.min(MIN_CONTRAST, contrastRatio(text, brand))) {
    amount -= 0.04;
  }

  return {
    "--color-brand": toHex(brand),
    "--color-brand-deep": toHex(mixBlack(brand, Math.max(amount, 0))),
    "--color-on-brand": on === "bg" ? "var(--color-bg)" : "var(--color-primary)",
  };
}
