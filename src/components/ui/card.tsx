import type { ComponentPropsWithoutRef, ElementType } from "react";

type CardProps<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/** Card neutro: surface, raio 24, anel de 1px e profundidade leve só com box-shadow (`card-tactile`). */
export function Card<T extends ElementType = "div">({ as, className = "", ...rest }: CardProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={`card-tactile rounded-card bg-surface ${className}`} {...rest} />;
}
