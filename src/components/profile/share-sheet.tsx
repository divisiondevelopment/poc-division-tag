"use client";

import { LinkIcon, ShareNetworkIcon } from "@phosphor-icons/react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { QrCode } from "@/components/profile/qr-code";

type ShareSheetProps = {
  open: boolean;
  onClose: () => void;
  /** Endereço codificado no QR (leva ?v=1 para contar a leitura). */
  qrUrl: string;
  onCopy: () => void;
  onShare: () => void;
};

/** Sheet do QR: QR em destaque, copiar link e compartilhar. */
export function ShareSheet({ open, onClose, qrUrl, onCopy, onShare }: ShareSheetProps) {
  return (
    <BottomSheet open={open} onClose={onClose} title="Compartilhar perfil" description="Aponte a câmera para salvar o contato.">
      <div className="flex justify-center rounded-card bg-surface p-6">
        <QrCode value={qrUrl} size={200} label="QR code do perfil" />
      </div>
      <div className="flex flex-col gap-3">
        <Button variant="secondary" icon={<LinkIcon size={20} aria-hidden="true" />} onClick={onCopy}>
          Copiar link
        </Button>
        <Button icon={<ShareNetworkIcon size={20} aria-hidden="true" />} onClick={onShare}>
          Compartilhar
        </Button>
      </div>
    </BottomSheet>
  );
}
