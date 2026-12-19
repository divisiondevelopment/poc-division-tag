import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "disabled";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-bg hover:brightness-110",
  secondary: "bg-surface text-primary hover:bg-surface-tint",
  disabled: "bg-border text-text-3",
};

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  variant?: Variant;
  /** Ícone Phosphor (20 px) antes do rótulo. */
  icon?: ReactNode;
  children: ReactNode;
};

/** Botão em pílula, 56 px de altura. Principal usa a cor da empresa (--color-brand). */
export function Button({ variant = "primary", icon, className = "", children, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={variant === "disabled" || rest.disabled}
      className={`inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-body font-semibold transition-[filter,background-color,transform] active:scale-[0.98] disabled:active:scale-100 ${variants[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
