import { meshColors } from "@/lib/brand";
import { COVER_PRESETS, type CoverLight } from "@/lib/cover-presets";
import type { CoverStyle } from "@/types";

/** Cores do brand-mesh sem brandColor: pré-calculadas por paleta (--pal-mesh-* em globals.css). */
const PALETTE_MESH = ["var(--pal-mesh-1)", "var(--pal-mesh-2)", "var(--pal-mesh-3)", "var(--pal-mesh-4)"];

export type ResolvedCover =
  | { type: "mesh"; colors: string[] }
  | { type: "linear"; colors: string[]; angle: number; light?: CoverLight };

/**
 * Resolve a capa. Preset existente: o dele (mesh ou linear). Caso contrário (brand-mesh, ausente ou preset
 * inexistente): mesh do brandColor da empresa, ou o da paleta ativa se não houver brandColor.
 */
export function resolveCover(coverStyle: CoverStyle | undefined, brandColor?: string): ResolvedCover {
  if (typeof coverStyle === "object") {
    const preset = COVER_PRESETS[coverStyle.preset];
    if (preset?.type === "linear") return { type: "linear", colors: preset.colors, angle: preset.angle ?? 135, light: preset.light };
    if (preset?.type === "mesh") return { type: "mesh", colors: preset.colors };
  }
  return { type: "mesh", colors: (brandColor && meshColors(brandColor)) || PALETTE_MESH };
}
