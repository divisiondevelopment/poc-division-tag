import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "disabled";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:brightness-110",
  secondary: "bg-surface text-primary hover:bg-surface-tint",
  disabled: "bg-border text-text-3",
};

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  variant?: Variant;
  /** Ícone Phosphor (20 px) antes do rótulo. */
  icon?: ReactNode;
  children: ReactNode;
};

const base =
  "inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-body font-semibold transition-[filter,background-color,transform] active:scale-[0.98]";

/** Botão em pílula, 56 px de altura. Principal usa a cor da empresa (--color-brand). */
export function Button({ variant = "primary", icon, className = "", children, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={variant === "disabled" || rest.disabled}
      className={`${base} disabled:active:scale-100 ${variants[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "children"> & {
  variant?: Exclude<Variant, "disabled">;
  icon?: ReactNode;
  /** Abre em nova aba. */
  external?: boolean;
  children: ReactNode;
};

/** Mesmo botão, como link (<a>). */
export function ButtonLink({ variant = "primary", icon, external, className = "", children, ...rest }: ButtonLinkProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </a>
  );
}
