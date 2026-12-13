// Classes compartilhadas do perfil, do modal e da tela de troca de contato.
// Sistema: superfícies opacas, um CTA dominante (pílula branca), ícones Phosphor.

/** Campo: 48px, raio 12, superfície opaca, borda 12%, foco #9ECCFA. */
export const fieldClass =
  "h-12 w-full rounded-field border border-line bg-surface-opaque px-4 text-body text-ice transition-colors focus-visible:border-highlight";

/** CTA dominante: pílula branca, texto navy 16/600, 56px. Largura definida por quem usa. */
export const ctaClass =
  "flex h-14 items-center justify-center gap-2 rounded-full bg-white text-base font-semibold text-navy shadow-cta transition-[background-color,transform] hover:bg-ice active:scale-[0.98]";

/** Botão de ícone circular 40px na superfície opaca. */
export const iconButtonClass =
  "flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-opaque text-white transition-colors hover:bg-surface-opaque-hover";

export const textLinkClass =
  "text-body font-medium text-highlight transition-colors hover:underline";

/** Bloco opaco (bio, lista de links). */
export const blockClass = "rounded-block bg-surface-opaque";

/** Ícones Phosphor: 20px em botões, 24px "fill" na linha de ações. */
export const ICON_SIZE = 20;
