import type { ReactNode } from "react";
import { IconTile } from "@/components/ui/icon-tile";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

type LinkRowProps = {
  href: string;
  /** Ícone Phosphor (24 px) dentro do IconTile. */
  icon: ReactNode;
  label: string;
  detail?: string;
};

/** Linha de link: ícone em IconTile, rótulo, endereço e seta. Abre em nova aba. */
export function LinkRow({ href, icon, label, detail }: LinkRowProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="-mx-4 flex items-center gap-4 px-4 py-3 transition-[background-color,box-shadow] hover:bg-bg/60 active:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.06)]"
    >
      <IconTile>{icon}</IconTile>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-body font-semibold">{label}</span>
        {detail && <span className="truncate text-secondary text-text-2">{detail}</span>}
      </span>
      <ArrowUpRightIcon size={20} aria-hidden="true" className="shrink-0 text-text-2" />
    </a>
  );
}
