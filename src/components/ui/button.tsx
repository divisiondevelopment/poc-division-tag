import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "brand" | "secondary" | "light" | "disabled";

const edge = "[--btn-edge:color-mix(in_oklab,var(--btn-bg)_90%,black)]";

const variants: Record<Variant, string> = {
  primary: `btn-tactile text-bg [--btn-bg:var(--color-primary)] [--btn-hl:rgb(255_255_255/0.14)] [--btn-glow:rgb(255_255_255/0.08)] [--btn-edge:color-mix(in_oklab,var(--btn-bg)_35%,transparent)]`,
  brand: `btn-tactile text-on-brand [--btn-bg:var(--color-brand)] [--btn-hl:var(--btn-brand-hl)] [--btn-glow:var(--btn-brand-glow)] ${edge}`,
  secondary:
    "btn-tactile text-primary [--btn-bg:var(--color-surface)] [--btn-hl:#fff] [--btn-glow:rgb(255_255_255/0.6)] [--btn-edge:var(--color-border)]",
  light:
    "btn-tactile text-primary [--btn-bg:var(--color-bg)] [--btn-hl:#fff] [--btn-glow:rgb(255_255_255/0.6)] [--btn-edge:var(--color-border)]",
  disabled: "bg-border text-text-3",
};

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  variant?: Variant;
  /** Ícone Phosphor (20 px) antes do rótulo. */
  icon?: ReactNode;
  children: ReactNode;
};

const base =
  "inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-body font-semibold";

/** Botão em pílula, 56 px de altura. `primary` usa a cor `primary`; `brand` usa a cor da empresa (--color-brand). */
export function Button({ variant = "primary", icon, className = "", children, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={variant === "disabled" || rest.disabled}
      className={`${base} ${variants[variant]} ${className}`}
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
