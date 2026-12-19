import type { ReactNode } from "react";

type ContactRowProps = {
  href: string;
  /** Abre em nova aba (links externos). */
  external?: boolean;
  /** Ícone Phosphor (24 px) no quadrado de 40 px. */
  icon: ReactNode;
  /** Nome do canal, lido por leitores de tela ("WhatsApp", "Email"…). */
  label: string;
  /** Valor exibido (telefone, e-mail, cidade); trunca com reticências. */
  value: string;
};

/** Linha de contato: ícone em quadrado de 40 px (raio 12) e o valor em 18/24. A linha inteira é o link. */
export function ContactRow({ href, external, icon, label, value }: ContactRowProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${label}: ${value}`}
      className="flex min-w-0 items-center gap-4 py-1 transition-opacity hover:opacity-80"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-chip bg-surface-tint text-accent-text">{icon}</span>
      <span className="min-w-0 flex-1 truncate text-value text-primary">{value}</span>
    </a>
  );
}
