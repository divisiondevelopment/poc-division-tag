"use client";

import { useSyncExternalStore } from "react";
import { PaletteIcon } from "@phosphor-icons/react/dist/ssr/Palette";
import { IconButton } from "@/components/ui/icon-button";
import { DEFAULT_PALETTE, PALETTE_KEY } from "@/lib/palette";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
  return () => observer.disconnect();
}

const current = () => document.documentElement.dataset.palette ?? DEFAULT_PALETTE;

/**
 * Botão flutuante para testar paletas: mostra a ativa e alterna para a próxima.
 * Só é montado com NEXT_PUBLIC_PALETTE_SWITCHER=true (layout.tsx). `inline`: botão de ícone no grupo da direita da capa do
 * perfil, antes de compartilhar (sem pílula nem nome); o flutuante some quando existe um inline na página.
 */
export function PaletteSwitcher({ palettes, inline = false }: { palettes: string[]; inline?: boolean }) {
  const active = useSyncExternalStore(subscribe, current, () => DEFAULT_PALETTE);

  function next() {
    const name = palettes[(palettes.indexOf(active) + 1) % palettes.length];
    document.documentElement.dataset.palette = name;
    try {
      localStorage.setItem(PALETTE_KEY, name);
    } catch {
      // armazenamento indisponível: vale só nesta página
    }
  }

  const label = `Trocar paleta, atual: ${active}`;
  // escondido com o QR inline aberto (mobile) e no Modo Evento
  const hide = "in-data-[qr=open]:max-lg:hidden in-data-[event]:hidden";

  if (inline) {
    return (
      <IconButton
        data-cover-switcher=""
        label={label}
        title={label}
        className={hide}
        icon={<PaletteIcon size={24} aria-hidden="true" />}
        onClick={next}
      />
    );
  }

  return (
    <div
      data-intro-hide=""
      className={`${hide} fixed left-[max(0.75rem,env(safe-area-inset-left))] top-[max(0.75rem,env(safe-area-inset-top))] z-40 flex items-center gap-2 rounded-full bg-surface-tint pl-4 [html:has([data-cover-switcher])_&]:hidden`}
    >
      <span className="text-caption text-primary">{active}</span>
      <IconButton label={label} title={label} icon={<PaletteIcon size={24} aria-hidden="true" />} onClick={next} />
    </div>
  );
}
