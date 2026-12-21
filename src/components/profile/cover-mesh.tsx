import { useId, type CSSProperties } from "react";

// Posição de cada mancha (x y, em %). Com 3 cores usa as três primeiras.
const SPOTS = ["15% 20%", "85% 15%", "70% 95%", "10% 90%"];

/**
 * Capa em mesh gradient feita só de código: 3 a 4 radial-gradients sobrepostos, desfocados,
 * com uma camada de ruído fino (SVG feTurbulence) por cima. Sem imagens. Preenche o contêiner pai.
 * As cores chegam prontas (hex ou var(--…)) e entram como variáveis CSS inline (--mesh-1…4).
 */
export function CoverMesh({ colors }: { colors: string[] }) {
  const noise = useId();
  const layers = colors.slice(0, SPOTS.length);
  const vars = Object.fromEntries(layers.map((c, i) => [`--mesh-${i + 1}`, c])) as CSSProperties;
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{ ...vars, backgroundColor: "var(--mesh-1)" }}>
      <div
        className="absolute inset-0 scale-125 blur-2xl"
        style={{ backgroundImage: layers.map((_, i) => `radial-gradient(circle at ${SPOTS[i]}, var(--mesh-${i + 1}) 0%, transparent 60%)`).join(", ") }}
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
