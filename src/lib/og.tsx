// Prévia de link (Open Graph): tokens e helpers das imagens geradas com next/og (DESIGN.md "Prévia de link").
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { join } from "node:path";
import { onBrandColor, parseHex } from "@/lib/brand";
import type { ResolvedCover } from "@/lib/cover";
import { DEFAULT_PALETTE } from "@/lib/palette";
import { PRODUCT_NAME } from "@/lib/product";
import { profileUrl } from "@/lib/mock-profile";

export const OG_SIZE = { width: 1200, height: 630 } as const;

// Espelham os tokens da paleta padrão (globals.css): o ImageResponse não lê CSS.
export const OG = {
  bg: "#FFFFFF",
  primary: "#121411",
  text2: "#585F52",
  text3: "#9AA092",
  border: "#E4E7DF",
  surfaceTint: "#F1FCD6",
  accentText: "#3F6212",
  defaultBrand: "#C4F24A",
} as const;

/** Cor da empresa (brandColor válido ou a padrão) e o texto sobre ela, pela mesma regra de contraste do perfil. */
export function ogBrand(brandColor?: string) {
  const rgb = brandColor ? parseHex(brandColor) : null;
  const brand = rgb ? brandColor! : OG.defaultBrand;
  const on = onBrandColor(parseHex(brand)!, OG.primary) === "bg" ? "#FFFFFF" : OG.primary;
  return { brand, on };
}

/** Geist 400 e 600 (TTF em src/fonts/og, licença OFL): o satori não lê woff2. */
export async function ogFonts() {
  const dir = join(process.cwd(), "src/fonts/og");
  const [regular, semibold] = await Promise.all([readFile(join(dir, "Geist-Regular.ttf")), readFile(join(dir, "Geist-SemiBold.ttf"))]);
  return [
    { name: "Geist", data: regular, style: "normal" as const, weight: 400 as const },
    { name: "Geist", data: semibold, style: "normal" as const, weight: 600 as const },
  ];
}

/**
 * Foto local de /public, redimensionada (sharp, quadrada, recorte pelo topo, JPEG q80) e embutida como data URI:
 * o ImageResponse não busca arquivos do disco e uma foto grande pesaria na geração. Padrão 560x560 (o dobro de 280);
 * os avatares pequenos do evento usam 256. Sem arquivo, undefined.
 */
export async function ogPhoto(path?: string, px = 560): Promise<string | undefined> {
  if (!path?.startsWith("/")) return undefined;
  try {
    const jpeg = await sharp(join(process.cwd(), "public", path))
      .rotate()
      .resize(px, px, { fit: "cover", position: "top" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return undefined;
  }
}

/**
 * Imagem local de /public (PNG, JPEG ou SVG) rasterizada em PNG com a altura dada, proporção mantida, como data URI
 * com as medidas finais (logo da empresa no card de compartilhar). Sem arquivo, undefined.
 */
export async function ogLogo(path: string | undefined, height: number): Promise<{ src: string; width: number; height: number } | undefined> {
  if (!path?.startsWith("/")) return undefined;
  try {
    const { data, info } = await sharp(join(process.cwd(), "public", path), { density: 300 })
      .resize({ height, fit: "inside" })
      .png()
      .toBuffer({ resolveWithObject: true });
    return { src: `data:image/png;base64,${data.toString("base64")}`, width: info.width, height: info.height };
  } catch {
    return undefined;
  }
}

/**
 * Variáveis --pal-* de uma paleta, lidas do bloco [data-palette="nome"] de globals.css (o ImageResponse não lê CSS).
 * Nome ausente, inválido ou inexistente: a paleta padrão.
 */
export async function ogPalette(name?: string | null): Promise<Record<string, string>> {
  const css = await readFile(join(process.cwd(), "src/app/globals.css"), "utf8");
  const block = (n: string) => css.match(new RegExp(`\\[data-palette="${n}"\\]\\s*\\{([^}]*)\\}`))?.[1];
  const body = (name && /^[a-z0-9-]+$/.test(name) && block(name)) || block(DEFAULT_PALETTE) || "";
  return Object.fromEntries([...body.matchAll(/(--pal-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

/** var(--pal-x) → valor da paleta; outros valores passam direto. */
const resolveVars = (colors: string[], pal: Record<string, string>) =>
  colors.map((c) => pal[c.match(/^var\((--pal-[\w-]+)\)$/)?.[1] ?? ""] ?? c);

/**
 * Capa do perfil rasterizada (PNG data URI) em w x h, a mesma de components/profile/cover*.tsx: mesh = fundo na 1ª cor
 * e manchas radiais (farthest-corner, cor → transparente a 60%) numa camada 125% maior desfocada (blur 40 × scale);
 * linear = gradiente no ângulo CSS, com o ponto de luz opcional. Sem o ruído fino do mesh (10% em overlay).
 */
export async function ogCover(cover: ResolvedCover, w: number, h: number, scale: number, pal: Record<string, string>): Promise<string> {
  const colors = resolveVars(cover.colors, pal);
  const radial = (id: string, cx: number, cy: number, box: { x: number; y: number; w: number; h: number }, color: string, opacity: number, end: number) => {
    const r = Math.max(...[[box.x, box.y], [box.x + box.w, box.y], [box.x, box.y + box.h], [box.x + box.w, box.y + box.h]].map(([x, y]) => Math.hypot(x - cx, y - cy)));
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/><stop offset="${end}" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  };
  let defs = "";
  let body = "";
  if (cover.type === "mesh") {
    const spots = [[15, 20], [85, 15], [70, 95], [10, 90]];
    const box = { x: -w * 0.125, y: -h * 0.125, w: w * 1.25, h: h * 1.25 };
    const layers = colors.slice(0, spots.length);
    layers.forEach((c, i) => {
      defs += radial(`m${i}`, box.x + (box.w * spots[i][0]) / 100, box.y + (box.h * spots[i][1]) / 100, box, c, 1, 0.6);
    });
    const blur = 40 * scale;
    defs += `<filter id="b" x="${box.x - blur * 3}" y="${box.y - blur * 3}" width="${box.w + blur * 6}" height="${box.h + blur * 6}" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="${blur}"/></filter>`;
    // a primeira camada do CSS fica por cima: desenha da última para a primeira
    const rects = layers.map((_, i) => `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="url(#m${i})"/>`).reverse().join("");
    body = `<rect width="${w}" height="${h}" fill="${colors[0]}"/><g filter="url(#b)">${rects}</g>`;
  } else {
    const a = (cover.angle * Math.PI) / 180;
    const len = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a));
    const [dx, dy] = [(Math.sin(a) * len) / 2, (-Math.cos(a) * len) / 2];
    const stops = colors.map((c, i) => `<stop offset="${colors.length > 1 ? i / (colors.length - 1) : 0}" stop-color="${c}"/>`).join("");
    defs += `<linearGradient id="l" gradientUnits="userSpaceOnUse" x1="${w / 2 - dx}" y1="${h / 2 - dy}" x2="${w / 2 + dx}" y2="${h / 2 + dy}">${stops}</linearGradient>`;
    body = `<rect width="${w}" height="${h}" fill="url(#l)"/>`;
    if (cover.light) {
      const box = { x: 0, y: 0, w, h };
      defs += radial("lt", (w * cover.light.x) / 100, (h * cover.light.y) / 100, box, "#fff", cover.light.opacity ?? 0.5, 0.55);
      body += `<rect width="${w}" height="${h}" fill="url(#lt)"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export const initialsOf = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

/** Domínio do perfil para o rodapé, ex.: poc-division-tag.vercel.app/bernardo. */
export const shortUrl = (path: string) => `${new URL(profileUrl).host}${path}`;

export { PRODUCT_NAME };
