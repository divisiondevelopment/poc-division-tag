import type { CSSProperties, Ref } from "react";
import styles from "@/components/brand/bippo-mascot.module.css";
import { BauhausAvatar as StaticMascot } from "@winkfold/avatars/server";
import { BauhausAvatar as InteractiveMascot } from "@winkfold/avatars/bauhaus";

const AVATAR = "bauhaus/bippo";

type BippoMascotProps = {
  /** Lado em px. */
  size: number;
  /** Segue o cursor e reage ao toque. Padrão: false (SVG estático, 0 KB de JS no cliente). */
  interactive?: boolean;
  className?: string;
  /**
   * "product" (padrão): cores do mascote do produto. "neutral": uma cor só (primary ou branco), sem a cor do produto;
   * é o único mascote permitido no perfil público.
   */
  tone?: "product" | "neutral";
  /** Só no neutral: fundo onde o mascote está. "light" = fundo claro (corpo `primary`); "brand" = sobre a cor da empresa (corpo na cor do texto sobre brand: `primary` ou branco, escolhida por contraste em src/lib/brand.ts). */
  on?: "light" | "brand";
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
export function BippoMascot({ size, interactive = false, className, tone = "product", on = "light", svgRef }: BippoMascotProps) {
  const Mascot = interactive ? InteractiveMascot : StaticMascot;
  const neutral = tone === "neutral";
  const colors: CSSProperties | undefined = neutral
    ? ({
        "--mascot-body": on === "brand" ? "var(--color-on-brand)" : "var(--color-primary)",
        "--mascot-detail": on === "brand" ? "var(--color-on-brand-alt)" : "var(--color-bg)",
      } as CSSProperties)
    : undefined;
  return (
    <Mascot
      avatar={AVATAR}
      size={size}
      title={false}
      aria-hidden="true"
      className={[neutral ? styles.neutral : "", className].filter(Boolean).join(" ") || undefined}
      style={colors}
      {...(interactive ? { interactive: true, ref: svgRef } : {})}
    />
  );
}
