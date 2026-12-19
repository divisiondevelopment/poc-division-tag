import { useId } from "react";

// Posição de cada mancha (x y, em %). Com 3 cores usa as três primeiras.
const SPOTS = ["15% 20%", "85% 15%", "70% 95%", "10% 90%"];

/**
 * Capa em mesh gradient feita só de código: 3 a 4 radial-gradients sobrepostos, desfocados,
 * com uma camada de ruído fino (SVG feTurbulence) por cima. Sem imagens. Preenche o contêiner pai.
 */
export function CoverMesh({ colors }: { colors: string[] }) {
  const noise = useId();
  const layers = colors.slice(0, SPOTS.length);
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{ backgroundColor: layers[0] }}>
      <div
        className="absolute inset-0 scale-125 blur-2xl"
        style={{ backgroundImage: layers.map((c, i) => `radial-gradient(circle at ${SPOTS[i]}, ${c} 0%, transparent 60%)`).join(", ") }}
      />
      <svg className="absolute inset-0 size-full opacity-10 mix-blend-overlay">
        <filter id={noise}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${noise})`} />
      </svg>
    </div>
  );
}
