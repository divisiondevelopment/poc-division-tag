import type { ReactNode } from "react";
import { IconTile } from "@/components/ui/icon-tile";

type ContactRowProps = {
  href: string;
  /** Abre em nova aba (links externos). */
  external?: boolean;
  /** Ícone Phosphor (24 px) no IconTile. */
  icon: ReactNode;
  /** Nome do canal, lido por leitores de tela ("WhatsApp", "Email"…). */
  label: string;
  /** Valor exibido (telefone, e-mail, cidade); trunca com reticências. */
  value: string;
};

/** Linha de contato: ícone em IconTile e o valor em 18/24. A linha inteira é o link. */
export function ContactRow({ href, external, icon, label, value }: ContactRowProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${label}: ${value}`}
      className="flex min-w-0 items-center gap-4 py-1 transition-opacity hover:opacity-80"
    >
      <IconTile>{icon}</IconTile>
      <span className="min-w-0 flex-1 truncate text-value text-primary">{value}</span>
    </a>
  );
}
