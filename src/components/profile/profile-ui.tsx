"use client";

import { createContext, useContext, type ReactNode } from "react";
import { QrCodeIcon } from "@phosphor-icons/react/dist/ssr/QrCode";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { IconButton } from "@/components/ui/icon-button";

/** Estado e ações da página do perfil (ProfileShell) que os botões da capa, renderizada no servidor, precisam. */
export type ProfileUi = {
  qrOpen: boolean;
  toggleQr: () => void;
  share: () => void;
  /** ref em forma de callback: a casca guarda o botão para devolver o foco ao fechar o QR. */
  setQrButton: (el: HTMLButtonElement | null) => void;
  qrPanelId: string;
};

export const ProfileUiContext = createContext<ProfileUi | null>(null);

/** Botões da direita da capa (seletor de paleta de teste, compartilhar e QR): a única parte interativa do topo do perfil. */
export function CoverActions({ leading }: { leading?: ReactNode }) {
  const ui = useContext(ProfileUiContext);
  if (!ui) return null;
  const { qrOpen, toggleQr, share, setQrButton, qrPanelId } = ui;
  // botões com fundo surface sólido: legíveis sobre qualquer capa
  return (
    <div className={`absolute right-5 flex ${qrOpen ? "top-5" : "top-[max(1.25rem,env(safe-area-inset-top))]"} items-center gap-2`}>
      {leading}
      <IconButton label="Compartilhar perfil" icon={<ShareNetworkIcon size={24} aria-hidden="true" />} onClick={share} />
      <IconButton
        ref={setQrButton}
        label={qrOpen ? "Fechar QR code" : "Mostrar QR code"}
        className="lg:hidden"
        icon={qrOpen ? <XIcon size={24} aria-hidden="true" /> : <QrCodeIcon size={24} aria-hidden="true" />}
        aria-expanded={qrOpen}
        aria-controls={qrPanelId}
        onClick={toggleQr}
      />
    </div>
  );
}
