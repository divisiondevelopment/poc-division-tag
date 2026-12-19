import { COVER_PRESETS } from "@/lib/cover-presets";
import type { CoverStyle } from "@/types";

/**
 * Cores do brand-mesh a partir do brand ativo (brandColor da empresa ou accent da paleta): matiz ±20° e
 * luminosidade variada, por sintaxe de cor relativa do CSS. Assim acompanha a paleta e o brandColor sem JS.
 */
export const BRAND_MESH_COLORS = [
  "var(--color-brand)",
  "hsl(from var(--color-brand) calc(h - 20) s calc(l + 16))",
  "hsl(from var(--color-brand) calc(h + 20) s calc(l - 16))",
  "hsl(from var(--color-brand) calc(h + 10) calc(s - 10) calc(l + 24))",
];

export type ResolvedCover = { kind: "photo" } | { kind: "mesh"; colors: string[] };

/** Prioridade com coverStyle ausente: foto desfocada se houver avatar; senão brand-mesh. */
export function resolveCover(coverStyle: CoverStyle | undefined, hasAvatar: boolean): ResolvedCover {
  const style = coverStyle ?? "photo";
  if (typeof style === "object") {
    const preset = COVER_PRESETS[style.preset];
    if (preset) return { kind: "mesh", colors: preset.colors };
    return resolveCover(undefined, hasAvatar);
  }
  if (style === "photo" && hasAvatar) return { kind: "photo" };
  return { kind: "mesh", colors: BRAND_MESH_COLORS };
}
