import type { CoverLight } from "@/lib/cover-presets";

type Props = {
  /** 2 ou 3 cores. */
  colors: string[];
  /** Graus; padrão 135 (diagonal). */
  angle?: number;
  /** Ponto de luz opcional: radial branco (40–60%) esmaecendo para transparente. */
  light?: CoverLight;
};

/** Capa em gradiente linear diagonal. Sem granulado e sem blur. Preenche o contêiner pai. */
export function CoverLinear({ colors, angle = 135, light }: Props) {
  const layers = [
    light && `radial-gradient(circle at ${light.x}% ${light.y}%, rgb(255 255 255 / ${light.opacity ?? 0.5}) 0%, transparent 55%)`,
    `linear-gradient(${angle}deg, ${colors.join(", ")})`,
  ].filter(Boolean);
  return <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: layers.join(", ") }} />;
}
