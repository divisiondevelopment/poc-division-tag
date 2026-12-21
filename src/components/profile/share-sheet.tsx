"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { DotsThreeIcon } from "@phosphor-icons/react/dist/ssr/DotsThree";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { LinkIcon } from "@phosphor-icons/react/dist/ssr/Link";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { ShareCard } from "@/components/profile/share-card";
import { copyLink } from "@/components/profile/share";
import { shareCardFilename, shareCardUrl } from "@/lib/share-card";
import type { ShareCardText } from "@/lib/share-card-text";
import type { UserProfile } from "@/types";

type ShareSheetProps = {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  /** Slug do perfil (nome do arquivo e rota do PNG). */
  username: string;
  /** Endereço público do perfil. */
  shareUrl: string;
  notify: (message: string, tone?: "success" | "error") => void;
  /** Texto do card já quebrado no servidor. */
  cardText: ShareCardText;
};

const noop = () => () => {};
const canShare = () => typeof navigator.share === "function";
const canShareFiles = () => {
  try {
    return canShare() && !!navigator.canShare?.({ files: [new File([""], "card.png", { type: "image/png" })] });
  } catch {
    return false;
  }
};

// abaixo de 360 px o círculo cai para 48 e "Copiar link" quebra em duas linhas: as legendas mantêm 4+ de folga
const circle =
  "flex size-12 min-[360px]:size-14 items-center justify-center rounded-full btn-tactile text-primary [--btn-bg:var(--color-surface)] [--btn-hl:#fff] [--btn-glow:rgb(255_255_255/0.6)] [--btn-edge:var(--color-border)]";
const shortcut = "flex flex-col items-center gap-2 text-caption text-text-2";

/** Atalho: círculo de 56 em surface, ícone de 24 em primary e legenda abaixo. Link externo com `href`, botão com `onClick`. */
function Shortcut({ icon, label, href, onClick }: { icon: ReactNode; label: string; href?: string; onClick?: () => void }) {
  const inner = (
    <>
      <span className={circle}>{icon}</span>
      <span className="text-center max-[359px]:max-w-14">{label}</span>
    </>
  );
  return (
    <li className="flex">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={shortcut}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={shortcut}>
          {inner}
        </button>
      )}
    </li>
  );
}

/**
 * Sheet de compartilhar (DESIGN.md "Sheet de compartilhar"): prévia do card, atalhos (copiar link, WhatsApp, LinkedIn,
 * Stories e Mais) e os botões Baixar e Compartilhar. O PNG do card (1080x1350) é baixado ao abrir, para o
 * compartilhamento com arquivo sair dentro do toque.
 */
export function ShareSheet({ open, onClose, profile, username, shareUrl, notify, cardText }: ShareSheetProps) {
  const native = useSyncExternalStore(noop, canShare, () => false);
  const files = useSyncExternalStore(noop, canShareFiles, () => false);
  const card = useRef<{ palette?: string; file: Promise<File | null> } | null>(null);

  // PNG do card na paleta ativa (cor da capa e da placa quando o perfil não tem brandColor)
  useEffect(() => {
    const palette = document.documentElement.dataset.palette;
    if (!open || (card.current && card.current.palette === palette)) return;
    const file = fetch(shareCardUrl(username, palette))
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((b) => new File([b], shareCardFilename(username), { type: "image/png" }))
      .catch(() => {
        card.current = null;
        return null;
      });
    card.current = { palette, file };
  }, [open, username]);

  const getCard = () => card.current?.file ?? Promise.resolve(null);
  const title = profile.name;

  async function copy() {
    const ok = await copyLink(shareUrl);
    notify(ok ? "Link copiado" : "Não foi possível copiar", ok ? "success" : "error");
  }

  async function shareData(data: ShareData) {
    try {
      await navigator.share(data);
    } catch {
      // fechado pelo usuário
    }
  }

  async function stories() {
    const file = await getCard();
    if (file) await shareData({ files: [file] });
    else notify("Não foi possível gerar a imagem", "error");
  }

  async function download() {
    const file = await getCard();
    if (!file) return notify("Não foi possível gerar a imagem", "error");
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function share() {
    if (!native) return copy();
    const file = files ? await getCard() : null;
    await shareData(file ? { files: [file], title, url: shareUrl } : { title, url: shareUrl });
  }

  const shortcuts = [
    <Shortcut key="copy" label="Copiar link" icon={<LinkIcon size={24} aria-hidden="true" />} onClick={() => void copy()} />,
    <Shortcut
      key="whatsapp"
      label="WhatsApp"
      icon={<WhatsappLogoIcon size={24} aria-hidden="true" />}
      href={`https://wa.me/?text=${encodeURIComponent(`${profile.name} ${shareUrl}`)}`}
    />,
    <Shortcut
      key="linkedin"
      label="LinkedIn"
      icon={<LinkedinLogoIcon size={24} aria-hidden="true" />}
      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
    />,
    files && <Shortcut key="stories" label="Stories" icon={<InstagramLogoIcon size={24} aria-hidden="true" />} onClick={() => void stories()} />,
    native && (
      <Shortcut key="more" label="Mais" icon={<DotsThreeIcon size={24} weight="bold" aria-hidden="true" />} onClick={() => void shareData({ title, url: shareUrl })} />
    ),
  ].filter(Boolean);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Compartilhar"
      centerTitle
      footer={
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" icon={<DownloadSimpleIcon size={20} aria-hidden="true" />} onClick={() => void download()}>
            Baixar
          </Button>
          <Button icon={<ShareNetworkIcon size={20} aria-hidden="true" />} onClick={() => void share()}>
            Compartilhar
          </Button>
        </div>
      }
    >
      <ShareCard profile={profile} shareUrl={shareUrl} text={cardText} />
      <ul className="flex justify-between">{shortcuts}</ul>
    </BottomSheet>
  );
}
