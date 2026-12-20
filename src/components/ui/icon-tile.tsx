import type { ReactNode } from "react";
import Image from "next/image";

type IconTileProps = {
  /** Ícone Phosphor (24 px) ou iniciais. Ignorado quando há `src`. */
  children?: ReactNode;
  /** Foto (avatar): ocupa o tile inteiro (44x44, object-cover). */
  src?: string;
  className?: string;
};

/**
 * Container de ícone: quadrado arredondado de 44 px em surface-tint. Círculo é só para controles clicáveis.
 * `overflow-hidden` faz qualquer conteúdo herdar o raio; a luz interna do `tile-tactile` fica por cima da foto.
 */
export function IconTile({ children, src, className = "" }: IconTileProps) {
  return (
    <span
      className={`tile-tactile flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-tile bg-surface-tint text-accent-text ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="44px"
          className="size-full object-cover object-top"
        />
      ) : (
        children
      )}
    </span>
  );
}
