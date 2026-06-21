import { type HTMLAttributes } from "react";

type Variant = "default" | "success" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  default: "bg-accent text-white",
  success:
    "bg-[color-mix(in_srgb,var(--color-success)_15%,transparent)] text-success border border-[color-mix(in_srgb,var(--color-success)_30%,transparent)]",
  outline:
    "bg-transparent text-[var(--color-text-muted)] border border-[var(--color-border)]",
};

export function Badge({ variant = "default", className = "", children, ...props }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
