import type { ReactNode } from "react";
import { IconTile } from "@/components/ui/icon-tile";
import { Card } from "@/components/ui/card";

type QuickTileProps = {
  href: string;
  /** Abre em nova aba (links externos). */
  external?: boolean;
  /** Ícone Phosphor (24 px) dentro do IconTile. */
  icon: ReactNode;
  label: string;
  detail?: string;
};

/** Tile de ação rápida: surface, raio 24, ícone em IconTile. */
export function QuickTile({ href, external, icon, label, detail }: QuickTileProps) {
  return (
    <Card
      as="a"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex min-w-0 flex-col gap-4 p-5 transition-colors hover:bg-surface-tint"
    >
      <IconTile>{icon}</IconTile>
      <span className="flex min-w-0 flex-col">
        <span className="text-body font-semibold">{label}</span>
        {detail && <span className="text-secondary text-text-2 [overflow-wrap:anywhere]">{detail}</span>}
      </span>
    </Card>
  );
}
