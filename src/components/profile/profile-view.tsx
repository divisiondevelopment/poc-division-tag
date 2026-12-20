"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowsLeftRight";
import { UserPlusIcon } from "@phosphor-icons/react/dist/ssr/UserPlus";
import { Card } from "@/components/ui/card";
import { ProfileSections } from "@/components/profile/profile-sections";
import { Toast, useToast } from "@/components/ui/toast";
import { PRODUCT_NAME } from "@/lib/product";
import { detectPlatform, SAVE_INSTRUCTION, useSavedContacts } from "@/lib/saved-contacts";
import { brandVars } from "@/lib/brand";
import { copyLink, saveContact, shareProfile } from "@/components/profile/actions";
import { FloatingActions } from "@/components/profile/floating-actions";
import { EventTracker } from "@/components/profile/event-tracker";
import { ExchangeSheet } from "@/components/profile/exchange-sheet";
import { QrCode } from "@/components/profile/qr-code";
import { ShareSheet } from "@/components/profile/share-sheet";
import type { UserProfile } from "@/types";

type Props = {
  profile: UserProfile;
  /** Slug do perfil (usado nos eventos). */
  page: string;
  /** Endereço do QR (com ?v=1). */
  qrUrl: string;
  /** Endereço público do perfil, para copiar e compartilhar. */
  shareUrl: string;
};

export function ProfileView({ profile, page, qrUrl, shareUrl }: Props) {
  const [sheet, setSheet] = useState<"exchange" | "share" | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const qrButton = useRef<HTMLButtonElement>(null);
  const qrPanel = useRef<HTMLDivElement>(null);
  const qrWasOpen = useRef(false);
  const qrPanelId = useId();
  const toast = useToast();
  const savedContacts = useSavedContacts();
  const close = () => setSheet(null);

  useEffect(() => {
    if (qrOpen) qrPanel.current?.focus({ preventScroll: true });
    else if (qrWasOpen.current) qrButton.current?.focus({ preventScroll: true });
    qrWasOpen.current = qrOpen;
    // o seletor de paleta (só em teste) se esconde enquanto o QR está aberto
    document.documentElement.dataset.qr = qrOpen ? "open" : "closed";
    return () => {
      delete document.documentElement.dataset.qr;
    };
  }, [qrOpen]);

  // Os dois estados são layouts estáticos; a transição é uma View Transition (só composite), sem animar layout.
  function changeQr(open: boolean) {
    window.scrollTo({ top: 0, behavior: "instant" });
    const apply = () => flushSync(() => setQrOpen(open));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof document.startViewTransition !== "function") apply();
    else document.startViewTransition(apply);
  }

  useEffect(() => {
    if (!qrOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sheet === null) changeQr(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [qrOpen, sheet]);

  function handleSave() {
    saveContact(profile);
    savedContacts.mark(page);
    toast.show("Contato pronto para salvar", "success", SAVE_INSTRUCTION[detectPlatform()]);
  }
  const handleExchange = () => setSheet("exchange");

  async function doShare() {
    const result = await shareProfile(profile, shareUrl);
    if (result === "copied") toast.show("Link copiado");
    if (result !== "none") close();
  }
  // com compartilhamento nativo o botão da capa chama direto; o sheet é o fallback
  const handleShare = () => (typeof navigator.share === "function" ? void doShare() : setSheet("share"));

  const brand = brandVars(profile.brandColor) as CSSProperties | undefined;

  return (
    <div
      className={`min-h-dvh font-sans text-primary lg:bg-surface ${qrOpen ? "bg-surface" : "bg-bg"}`}
      style={brand}
    >
      <div id={qrPanelId} inert={!qrOpen} className={`[view-transition-name:profile-qr] lg:hidden ${qrOpen ? "block" : "hidden"}`}>
        <div
          ref={qrPanel}
          tabIndex={-1}
          aria-label="QR Code do perfil"
          className="flex flex-col items-center gap-4 px-screen pb-8 pt-[calc(3.5rem+env(safe-area-inset-top))] outline-none"
        >
          <button type="button" onClick={() => changeQr(false)} aria-label="Fechar QR code" className="rounded-tile">
            <QrCode
              value={qrUrl}
              size={232}
              label={`QR code do perfil de ${profile.name}`}
              logo={profile.companyLogo}
              avatar={profile.avatar}
              animate
              className="card-tactile"
            />
          </button>
          <p className="text-secondary text-text-2">Aponte a câmera para salvar o contato</p>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[960px] justify-center gap-10 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:px-6 lg:pt-8">
        <main className={`flex w-full max-w-[440px] min-w-0 flex-col [view-transition-name:profile-card] ${qrOpen ? "max-lg:card-tactile max-lg:mx-screen max-lg:overflow-hidden max-lg:rounded-hero max-lg:bg-bg" : ""} lg:card-tactile lg:h-fit lg:overflow-hidden lg:rounded-hero lg:bg-bg lg:pb-8`}>
          <ProfileSections
            profile={profile}
            top={{ priorityImage: true, onShare: handleShare, qr: { open: qrOpen, onToggle: () => changeQr(!qrOpen), buttonRef: qrButton, panelId: qrPanelId } }}
          />

          <footer className="mt-8 px-screen pt-4 text-center text-caption text-text-2">
            <Link href="/division-tag" className="hover:underline">
              Feito com {PRODUCT_NAME}
            </Link>
          </footer>
        </main>

        <Card as="aside" className="sticky top-8 hidden h-fit w-[440px] shrink-0 flex-col items-center gap-6 p-10 lg:flex">
          <QrCode value={qrUrl} size={280} label={`QR code do perfil de ${profile.name}`} logo={profile.companyLogo} avatar={profile.avatar} />
          <p className="text-section">Aponte a câmera para salvar</p>
        </Card>
      </div>

      <FloatingActions
        saveIcon={<UserPlusIcon size={20} aria-hidden="true" />}
        exchangeIcon={<ArrowsLeftRightIcon size={20} aria-hidden="true" />}
        onSave={handleSave}
        onExchange={handleExchange}
        saved={savedContacts.isSaved(page)}
      />

      <ExchangeSheet
        open={sheet === "exchange"}
        onClose={close}
        recipient={{ name: profile.name, page }}
        saved={savedContacts.isSaved(page)}
        onSave={handleSave}
      />
      <ShareSheet
        open={sheet === "share"}
        onClose={close}
        onCopy={() => {
          close();
          void copyLink(shareUrl).then((ok) =>
            ok ? toast.show("Link copiado") : toast.show("Não foi possível copiar", "error"),
          );
        }}
        onShare={doShare}
      />
      <Toast message={toast.message} detail={toast.detail} tone={toast.tone} />
      <EventTracker page={page} />
    </div>
  );
}
