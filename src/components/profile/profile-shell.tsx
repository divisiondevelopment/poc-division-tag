"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowsLeftRight";
import { UserPlusIcon } from "@phosphor-icons/react/dist/ssr/UserPlus";
import { Card } from "@/components/ui/card";
import { Toast, useToast } from "@/components/ui/toast";
import { PRODUCT_NAME } from "@/lib/product";
import {
  detectPlatform,
  SAVE_INSTRUCTION,
  useSavedContacts,
} from "@/lib/saved-contacts";
import { preloadWhenIdle, useLazy } from "@/lib/use-lazy";
import { brandVars } from "@/lib/brand";
import { copyLink, shareProfile } from "@/components/profile/share";
import { FloatingActions } from "@/components/profile/floating-actions";
import { EventTracker } from "@/components/profile/event-tracker";
import { ProfileUiContext } from "@/components/profile/profile-ui";
import type { UserProfile } from "@/types";

// Carregados sob demanda (fora do first load); baixados em ociosidade, depois da hidratação.
const loadQr = () => import("@/components/profile/qr-code");
const loadExchange = () => import("@/components/profile/exchange-sheet");
const loadShare = () => import("@/components/profile/share-sheet");
const loadActions = () => import("@/components/profile/actions");

type Props = {
  /** Overlay da entrada do mascote. Fica fora do <main>: o view-transition-name dele cria um stacking context que prenderia o overlay abaixo da barra flutuante. */
  intro?: ReactNode;
  profile: UserProfile;
  /** Slug do perfil (usado nos eventos). */
  page: string;
  /** Endereço do QR (com ?v=1). */
  qrUrl: string;
  /** Endereço público do perfil, para copiar e compartilhar. */
  shareUrl: string;
  /** As seções do perfil, renderizadas no servidor (ProfileSections). */
  children: ReactNode;
};

const LG = "(min-width: 1024px)";
const subscribeLg = (cb: () => void) => {
  const mq = window.matchMedia(LG);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Espaço reservado do tamanho do QR enquanto o módulo (e a lib qrcode) não chegou. */
const QrPlaceholder = ({
  size,
  className = "",
}: {
  size: number;
  className?: string;
}) => (
  <div
    className={`rounded-tile bg-bg ${className}`}
    style={{ width: size, height: size }}
  />
);

/**
 * Casca interativa da página do perfil: estado do QR inline, barra de ações, sheets e toast. O conteúdo (identidade,
 * contatos, links…) chega pronto do servidor em `children`; a capa conversa com a casca pelo ProfileUiContext.
 */
export function ProfileShell({
  intro,
  profile,
  page,
  qrUrl,
  shareUrl,
  children,
}: Props) {
  const [sheet, setSheet] = useState<"exchange" | "share" | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const qrButton = useRef<HTMLButtonElement>(null);
  const qrPanel = useRef<HTMLDivElement>(null);
  const qrWasOpen = useRef(false);
  const qrPanelId = useId();
  const toast = useToast();
  const savedContacts = useSavedContacts();
  const isLg = useSyncExternalStore(
    subscribeLg,
    () => window.matchMedia(LG).matches,
    () => false,
  );
  const close = () => setSheet(null);

  // módulos sob demanda: o QR só quando o inline abre (ou no lg, depois da hidratação); sheets ao abrir
  const qr = useLazy(loadQr, qrOpen || isLg);
  const exchange = useLazy(loadExchange, sheet === "exchange");
  const share = useLazy(loadShare, sheet === "share");
  useEffect(
    () => preloadWhenIdle([loadQr, loadExchange, loadShare, loadActions]),
    [],
  );

  useEffect(() => {
    if (qrOpen) qrPanel.current?.focus({ preventScroll: true });
    else if (qrWasOpen.current)
      qrButton.current?.focus({ preventScroll: true });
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
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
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

  async function handleSave() {
    const { saveContact } = await loadActions(); // gerador de .vcf sob demanda
    saveContact(profile);
    savedContacts.mark(page);
    toast.show(
      "Contato pronto para salvar",
      "success",
      SAVE_INSTRUCTION[detectPlatform()],
    );
  }

  async function doShare() {
    const result = await shareProfile(profile, shareUrl);
    if (result === "copied") toast.show("Link copiado");
    if (result !== "none") close();
  }
  // com compartilhamento nativo o botão da capa chama direto; o sheet é o fallback
  const handleShare = () =>
    typeof navigator.share === "function" ? void doShare() : setSheet("share");

  const setQrButton = useCallback((el: HTMLButtonElement | null) => {
    qrButton.current = el;
  }, []);
  const ui = useMemo(
    () => ({
      qrOpen,
      toggleQr: () => changeQr(!qrOpen),
      share: handleShare,
      setQrButton,
      qrPanelId,
    }),
    // changeQr/handleShare só usam estado estável (setters) e `profile`/`shareUrl`
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [qrOpen, qrPanelId, shareUrl],
  );

  const brand = brandVars(profile.brandColor) as CSSProperties | undefined;
  const qrLabel = `QR code do perfil de ${profile.name}`;
  const QrCode = qr?.QrCode;
  const ExchangeSheet = exchange?.ExchangeSheet;
  const ShareSheet = share?.ShareSheet;

  return (
    <ProfileUiContext.Provider value={ui}>
      <div
        className={`min-h-dvh font-sans text-primary lg:bg-surface ${qrOpen ? "bg-surface" : "bg-bg"}`}
        style={brand}
      >
        {intro}
        <div
          id={qrPanelId}
          inert={!qrOpen}
          className={`[view-transition-name:profile-qr] lg:hidden ${qrOpen ? "block" : "hidden"}`}
        >
          <div
            ref={qrPanel}
            tabIndex={-1}
            aria-label="QR Code do perfil"
            className="flex flex-col items-center gap-4 px-screen pb-8 pt-[calc(3.5rem+env(safe-area-inset-top))] outline-none"
          >
            <button
              type="button"
              onClick={() => changeQr(false)}
              aria-label="Fechar QR code"
              className="rounded-tile"
            >
              {QrCode && qrOpen ? (
                <QrCode
                  value={qrUrl}
                  size={232}
                  label={qrLabel}
                  logo={profile.companyLogo}
                logoBackground={profile.companyLogoBackground}
                  avatar={profile.avatar}
                  animate
                  className="card-tactile"
                />
              ) : (
                <QrPlaceholder size={232} className="card-tactile" />
              )}
            </button>
            <p className="text-secondary text-text-2">
              Aponte a câmera para salvar o contato
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[960px] justify-center gap-10 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:px-6 lg:pt-8">
          <main
            className={`flex w-full max-w-[440px] min-w-0 flex-col [view-transition-name:profile-card] ${qrOpen ? "max-lg:card-tactile max-lg:mx-screen max-lg:overflow-hidden max-lg:rounded-hero max-lg:bg-bg" : ""} lg:card-tactile lg:h-fit lg:overflow-hidden lg:rounded-hero lg:bg-bg lg:pb-8`}
          >
            {children}

            <footer className="mt-8 px-screen pt-4 text-center text-caption text-text-2">
              <Link href="/division-tag" className="hover:underline">
                Feito com {PRODUCT_NAME}
              </Link>
            </footer>
          </main>

          <Card
            as="aside"
            className="sticky top-8 hidden h-fit w-[440px] shrink-0 flex-col items-center gap-6 p-10 lg:flex"
          >
            {QrCode && isLg ? (
              <QrCode
                value={qrUrl}
                size={280}
                label={qrLabel}
                logo={profile.companyLogo}
                logoBackground={profile.companyLogoBackground}
                avatar={profile.avatar}
              />
            ) : (
              <QrPlaceholder size={280} />
            )}
            <p className="text-section">Aponte a câmera para salvar</p>
          </Card>
        </div>

        <FloatingActions
          saveIcon={<UserPlusIcon size={20} aria-hidden="true" />}
          exchangeIcon={<ArrowsLeftRightIcon size={20} aria-hidden="true" />}
          onSave={() => void handleSave()}
          onExchange={() => setSheet("exchange")}
          saved={savedContacts.isSaved(page)}
        />

        {ExchangeSheet && (
          <ExchangeSheet
            open={sheet === "exchange"}
            onClose={close}
            recipient={{ name: profile.name, page }}
            saved={savedContacts.isSaved(page)}
            onSave={() => void handleSave()}
          />
        )}
        {ShareSheet && (
          <ShareSheet
            open={sheet === "share"}
            onClose={close}
            onCopy={() => {
              close();
              void copyLink(shareUrl).then((ok) =>
                ok
                  ? toast.show("Link copiado")
                  : toast.show("Não foi possível copiar", "error"),
              );
            }}
            onShare={doShare}
          />
        )}
        <Toast
          message={toast.message}
          detail={toast.detail}
          tone={toast.tone}
        />
        <EventTracker page={page} />
      </div>
    </ProfileUiContext.Provider>
  );
}
