import type { ReactNode } from "react";
import Image from "next/image";
import { blurProps } from "@/lib/blur";

type IconTileProps = {
  /** Ícone Phosphor (24 px) ou iniciais. Ignorado quando há `src`. */
  children?: ReactNode;
  /** Foto (avatar): ocupa o tile inteiro (44x44, object-cover). */
  src?: string;
  /**
   * `md` (padrão): 44x44 em brand-tint (surface-tint sem brandColor). `lg`: 80x80 com raio de card (telas de sucesso).
   * `social`: quadrado que ocupa a coluna inteira da grade de redes sociais, em surface com estilo de card; o hover e o
   * active seguem as linhas de Links e vêm do `group` do link que envolve o tile.
   */
  size?: "md" | "lg" | "social";
  className?: string;
};

const SIZES = {
  md: "tile-tactile size-11 rounded-tile bg-brand-tint text-brand-text",
  lg: "tile-tactile size-20 rounded-card bg-brand-tint text-brand-text",
  social:
    "card-tactile aspect-square w-full rounded-tile bg-surface text-primary transition-[background-color,box-shadow] group-hover:bg-bg/60 group-active:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.06)]",
} as const;

/**
 * Container de ícone: quadrado arredondado de 44 px em brand-tint. Círculo é só para controles clicáveis.
 * `overflow-hidden` faz qualquer conteúdo herdar o raio; a luz interna do `tile-tactile` fica por cima da foto.
 */
export function IconTile({
  children,
  src,
  size = "md",
  className = "",
}: IconTileProps) {
  return (
    <span
      className={`flex ${SIZES[size]} shrink-0 items-center justify-center overflow-hidden ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="44px"
          {...blurProps(src)}
          className="size-full object-cover object-top"
        />
      ) : (
        children
      )}
    </span>
  );
}
