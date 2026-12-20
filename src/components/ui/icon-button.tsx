import type { ComponentProps, ReactNode } from "react";

type IconButtonProps = Omit<ComponentProps<"button">, "children" | "aria-label"> & {
  /** Obrigatório: o botão não tem texto. */
  label: string;
  /** Ícone Phosphor (24 px). */
  icon: ReactNode;
};

/** Botão de ícone: círculo de 44 px em surface. */
export function IconButton({ label, icon, className = "", type = "button", ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full btn-tactile text-primary [--btn-bg:var(--color-surface)] [--btn-hl:#fff] [--btn-glow:rgb(255_255_255/0.6)] [--btn-edge:var(--color-border)] ${className}`}
      {...rest}
    >
      {icon}
    </button>
  );
}
