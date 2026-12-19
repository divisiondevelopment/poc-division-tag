import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

type LinkRowProps = {
  href: string;
  /** Ícone Phosphor (24 px) dentro do círculo surface-tint. */
  icon: ReactNode;
  label: string;
  detail?: string;
};

/** Linha de link: ícone em círculo, rótulo, endereço e seta. Abre em nova aba. */
export function LinkRow({ href, icon, label, detail }: LinkRowProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 py-3 transition-opacity hover:opacity-80"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-tint text-accent-text">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-body font-semibold">{label}</span>
        {detail && <span className="truncate text-secondary text-text-2">{detail}</span>}
      </span>
      <ArrowUpRightIcon size={20} aria-hidden="true" className="shrink-0 text-text-2" />
    </a>
  );
}
