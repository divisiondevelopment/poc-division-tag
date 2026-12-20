import { CoverLinear } from "@/components/profile/cover-linear";
import { CoverMesh } from "@/components/profile/cover-mesh";
import type { ResolvedCover } from "@/lib/cover";

/** Escolhe o renderizador pelo tipo do preset. Preenche o contêiner pai (position: relative). */
export function Cover({ cover }: { cover: ResolvedCover }) {
  return cover.type === "linear" ? (
    <CoverLinear colors={cover.colors} angle={cover.angle} light={cover.light} />
  ) : (
    <CoverMesh colors={cover.colors} />
  );
}
