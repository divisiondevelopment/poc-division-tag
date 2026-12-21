// Cor da empresa (slot --color-brand): escolhe o texto por contraste (WCAG) e deriva o fim do gradiente.

// Espelham os tokens `primary` e `bg` de globals.css (aqui precisam ser números para calcular a luminância).
const PRIMARY = "#121411";
const WHITE = "#ffffff";
const MIN_CONTRAST = 4.5;

type Rgb = [number, number, number];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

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

const MIN_QR_EYE_CONTRAST = 3;

/** Miolo dos olhos do QR: `brand` se tiver 3:1 com branco; senão `primary`. */
export function qrEyeColor(brand: Rgb): "brand" | "primary" {
  return contrastRatio(parseHex(WHITE)!, brand) >= MIN_QR_EYE_CONTRAST ? "brand" : "primary";
}

const mixBlack = (rgb: Rgb, amount: number): Rgb => rgb.map((v) => v * (1 - amount)) as Rgb;

// color-mix(in oklab, ...) em JS: o contraste do texto de marca é calculado sobre o tint exato que o navegador mistura.
const toLinear = (v: number) => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (v: number) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
function toOklab([r, g, b]: Rgb): Rgb {
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function fromOklab([L, a, b]: Rgb): Rgb {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return lin.map((v) => clamp(fromLinear(clamp(v, 0, 1)), 0, 255)) as Rgb;
}
/** color-mix(in oklab, a pct%, b). */
function mixOklab(a: Rgb, pct: number, b: Rgb): Rgb {
  const [x, y] = [toOklab(a), toOklab(b)];
  return fromOklab(x.map((v, i) => v * pct + y[i] * (1 - pct)) as Rgb);
}
const MIN_TEXT_ON_TINT = 3;

/** Fundo dos tiles de ícone: a cor da empresa a 10% sobre branco (mistura em oklab, calculada aqui; o CSS recebe o hex pronto). */
export function brandTint(brand: Rgb): Rgb {
  return mixOklab(brand, 0.1, parseHex(WHITE)!);
}

/** Ícone sobre o tint: a própria cor se tiver 3:1; senão mistura com `primary` em passos de 10% até ter. */
export function brandText(brand: Rgb, primary: string = PRIMARY): Rgb {
  const tint = brandTint(brand);
  const dark = parseHex(primary)!;
  for (let step = 0; step <= 10; step++) {
    const c = step === 0 ? brand : mixOklab(dark, step / 10, brand);
    if (contrastRatio(c, tint) >= MIN_TEXT_ON_TINT) return c;
  }
  return dark;
}

/**
 * Variáveis CSS para a cor da empresa: --color-brand, --color-brand-deep (fim do gradiente, versão escura)
 * --color-on-brand (texto) e o brilho do botão tátil. Sem cor, ou com valor inválido, vale o padrão de globals.css.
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
    // perfil público: tiles de ícone e ícones de destaque na cor da empresa (substituem surface-tint e accent-text)
    "--color-brand-tint": toHex(brandTint(brand)),
    "--color-brand-text": toHex(brandText(brand, primary)),
    "--color-qr-eye": qrEyeColor(brand) === "brand" ? "var(--color-brand)" : "var(--color-primary)",
    "--color-on-brand": on === "bg" ? "var(--color-bg)" : "var(--color-primary)",
    /** Tom oposto ao do texto sobre brand (olhos do mascote neutro). */
    "--color-on-brand-alt": on === "bg" ? "var(--color-primary)" : "var(--color-bg)",
    // texto branco = fundo escuro: brilho do botão tátil mais discreto
    "--btn-brand-hl": on === "bg" ? "rgb(255 255 255 / 0.14)" : "rgb(255 255 255 / 0.55)",
    "--btn-brand-glow": on === "bg" ? "rgb(255 255 255 / 0.08)" : "rgb(255 255 255 / 0.35)",
  };
}

// ---------------------------------------------------------------------------------------------
// Mesh da capa: cores calculadas aqui (sem sintaxe de cor relativa do CSS, que o iOS < 18 não entende).

function rgbToHsl([r, g, b]: Rgb): [number, number, number] {
  const [rr, gg, bb] = [r / 255, g / 255, b / 255];
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === rr ? ((gg - bb) / d + (gg < bb ? 6 : 0)) : max === gg ? (bb - rr) / d + 2 : (rr - gg) / d + 4;
  return [h * 60, s * 100, l * 100];
}

function hslToRgb(h: number, s: number, l: number): Rgb {
  const [hh, ss, ll] = [(((h % 360) + 360) % 360) / 360, s / 100, l / 100];
  const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
  const p = 2 * ll - q;
  const f = (t: number) => {
    const x = (t + 1) % 1;
    return x < 1 / 6 ? p + (q - p) * 6 * x : x < 1 / 2 ? q : x < 2 / 3 ? p + (q - p) * (2 / 3 - x) * 6 : p;
  };
  return [f(hh + 1 / 3) * 255, f(hh) * 255, f(hh - 1 / 3) * 255];
}

/**
 * As 4 cores do mesh gradient da capa a partir da cor base (brandColor ou accent da paleta):
 * a própria cor, matiz −20° e +16 de luminosidade, matiz +20° e −16, matiz +10° (menos saturada) e +24.
 * Devolve undefined se a cor for inválida.
 */
export function meshColors(baseColor: string): string[] | undefined {
  const base = parseHex(baseColor);
  if (!base) return undefined;
  const [h, s, l] = rgbToHsl(base);
  const variant = (dh: number, ds: number, dl: number) => toHex(hslToRgb(h + dh, clamp(s + ds, 0, 100), clamp(l + dl, 0, 100)));
  return [toHex(base), variant(-20, 0, 16), variant(20, 0, -16), variant(10, -10, 24)];
}
