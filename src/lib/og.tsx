// Prévia de link (Open Graph): tokens e helpers das imagens geradas com next/og (DESIGN.md "Prévia de link").
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { onBrandColor, parseHex } from "@/lib/brand";
import { PRODUCT_NAME } from "@/lib/product";
import { profileUrl } from "@/lib/mock-profile";

export const OG_SIZE = { width: 1200, height: 630 } as const;

// Espelham os tokens da paleta padrão (globals.css): o ImageResponse não lê CSS.
export const OG = {
  bg: "#FFFFFF",
  primary: "#121411",
  text2: "#585F52",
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

/** Foto local de /public como data URI (o ImageResponse não busca arquivos do disco). Sem arquivo, undefined. */
export async function ogPhoto(path?: string): Promise<string | undefined> {
  if (!path?.startsWith("/")) return undefined;
  try {
    const data = await readFile(join(process.cwd(), "public", path));
    const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
    return `data:${type};base64,${data.toString("base64")}`;
  } catch {
    return undefined;
  }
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
