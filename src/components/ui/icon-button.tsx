import type { ComponentPropsWithoutRef, ReactNode } from "react";

type IconButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children" | "aria-label"> & {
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
      className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-surface-tint ${className}`}
      {...rest}
    >
      {icon}
    </button>
  );
}
