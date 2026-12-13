// Classes compartilhadas entre card, modal e tela de troca de contato.
// Alturas: botão 52 (h-13), campo 48 (h-12), ícone 40 (size-10).

export const fieldClass =
  "h-12 w-full rounded-field border border-line bg-glass px-4 text-body text-ice transition-colors focus-visible:border-highlight";

export const primaryButtonClass =
  "flex h-13 w-full items-center justify-center gap-2 rounded-control bg-brand text-body font-semibold text-white transition-colors hover:bg-brand-hover active:bg-brand-deep";

export const secondaryButtonClass =
  "flex h-13 w-full items-center justify-center gap-2 rounded-control border border-line bg-glass text-body font-semibold text-ice transition-colors hover:border-line-hover hover:bg-glass-strong";

export const iconButtonClass =
  "flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-glass text-ice transition-colors hover:border-line-hover hover:bg-glass-strong";

export const textLinkClass =
  "text-body font-medium text-highlight transition-colors hover:underline";

// Todos os ícones: 20px, mesmo traço.
export const ICON = { size: 20, strokeWidth: 1.75 } as const;
