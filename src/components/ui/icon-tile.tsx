import type { ReactNode } from "react";
import Image from "next/image";
import { blurProps } from "@/lib/blur";

type IconTileProps = {
  /** Ícone Phosphor (24 px) ou iniciais. Ignorado quando há `src`. */
  children?: ReactNode;
  /** Foto (avatar): ocupa o tile inteiro (44x44, object-cover). */
  src?: string;
  /** `lg`: 80x80 com raio de card (telas de sucesso). */
  size?: "md" | "lg";
  className?: string;
};

/**
 * Container de ícone: quadrado arredondado de 44 px em surface-tint. Círculo é só para controles clicáveis.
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
      className={`tile-tactile flex ${size === "lg" ? "size-20 rounded-card" : "size-11 rounded-tile"} shrink-0 items-center justify-center overflow-hidden bg-surface-tint text-accent-text ${className}`}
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
