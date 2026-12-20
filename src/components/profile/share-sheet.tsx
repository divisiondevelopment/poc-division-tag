"use client";

import { LinkIcon } from "@phosphor-icons/react/dist/ssr/Link";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";

type ShareSheetProps = {
  open: boolean;
  onClose: () => void;
  onCopy: () => void;
  onShare: () => void;
};

/** Sheet de compartilhar: copiar link e compartilhar (fallback quando não há compartilhamento nativo). */
export function ShareSheet({ open, onClose, onCopy, onShare }: ShareSheetProps) {
  return (
    <BottomSheet open={open} onClose={onClose} title="Compartilhar perfil" description="Copie o link ou envie pelo app que preferir.">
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
