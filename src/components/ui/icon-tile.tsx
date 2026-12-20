import type { ReactNode } from "react";

/** Container de ícone: quadrado arredondado de 44 px em surface-tint. Círculo é só para controles clicáveis. */
export function IconTile({ children }: { /** Ícone Phosphor (24 px). */ children: ReactNode }) {
  return (
    <span className="tile-tactile flex size-11 shrink-0 items-center justify-center rounded-tile bg-surface-tint text-accent-text">
      {children}
    </span>
  );
}
