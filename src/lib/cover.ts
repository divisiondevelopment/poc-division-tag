import { meshColors } from "@/lib/brand";
import { COVER_PRESETS } from "@/lib/cover-presets";
import type { CoverStyle } from "@/types";

/** Cores do brand-mesh sem brandColor: pré-calculadas por paleta (--pal-mesh-* em globals.css). */
const PALETTE_MESH = ["var(--pal-mesh-1)", "var(--pal-mesh-2)", "var(--pal-mesh-3)", "var(--pal-mesh-4)"];

/**
 * Cores do mesh da capa. Preset existente: as cores dele. Caso contrário (brand-mesh, ausente ou preset
 * inexistente): calculadas do brandColor da empresa, ou as da paleta ativa se não houver brandColor.
 */
export function coverColors(coverStyle: CoverStyle | undefined, brandColor?: string): string[] {
  if (typeof coverStyle === "object") {
    const preset = COVER_PRESETS[coverStyle.preset];
    if (preset) return preset.colors;
  }
  return (brandColor && meshColors(brandColor)) || PALETTE_MESH;
}
