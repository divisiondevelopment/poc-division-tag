import type { Ref } from "react";
import { BauhausAvatar as StaticMascot } from "@winkfold/avatars/server";
import { BauhausAvatar as InteractiveMascot } from "@winkfold/avatars/bauhaus";

const AVATAR = "bauhaus/bippo";

type BippoMascotProps = {
  /** Lado em px. */
  size: number;
  /** Segue o cursor e reage ao toque. Padrão: false (SVG estático, 0 KB de JS no cliente). */
  interactive?: boolean;
  className?: string;
  /** SVG do mascote, para disparar a animação de "bip" (só vale com `interactive`). */
  svgRef?: Ref<SVGSVGElement>;
};

/**
 * Mascote do produto. Único ponto de entrada do pacote @winkfold/avatars.
 * Sem `interactive`, usa o subpath `server` (serve em Server Components).
 * Com `interactive`, usa o subpath `bauhaus`, que já traz o "use client":
 * a ilha de cliente é só o mascote, o resto da página continua no servidor.
 * Decorativo: o texto vizinho já diz o que a tela é.
 */
export function BippoMascot({ size, interactive = false, className, svgRef }: BippoMascotProps) {
  const Mascot = interactive ? InteractiveMascot : StaticMascot;
  return (
    <Mascot
      avatar={AVATAR}
      size={size}
      title={false}
      aria-hidden="true"
      className={className}
      {...(interactive ? { interactive: true, ref: svgRef } : {})}
    />
  );
}
