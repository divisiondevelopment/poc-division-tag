import type { ReactNode } from "react";

type QuickTileProps = {
  href: string;
  /** Abre em nova aba (links externos). */
  external?: boolean;
  /** Ícone Phosphor (24 px) dentro do círculo surface-tint. */
  icon: ReactNode;
  label: string;
  detail?: string;
};

/** Tile de ação rápida: surface, raio 24, ícone em círculo de 48 px. */
export function QuickTile({ href, external, icon, label, detail }: QuickTileProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex min-w-0 flex-col gap-4 rounded-card bg-surface p-5 transition-colors hover:bg-surface-tint"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-surface-tint text-accent-text">{icon}</span>
      <span className="flex min-w-0 flex-col">
        <span className="text-body font-semibold">{label}</span>
        {detail && <span className="text-secondary text-text-2 [overflow-wrap:anywhere]">{detail}</span>}
      </span>
    </a>
  );
}
