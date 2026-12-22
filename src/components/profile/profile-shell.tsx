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
import { FloatingActions } from "@/components/profile/floating-actions";
import { EventTracker } from "@/components/profile/event-tracker";
import { ProfileUiContext } from "@/components/profile/profile-ui";
import type { ShareCardText } from "@/lib/share-card-text";
import type { UserProfile } from "@/types";

// Carregados sob demanda (fora do first load); baixados em ociosidade, depois da hidratação.
const loadQr = () => import("@/components/profile/qr-code");
const loadExchange = () => import("@/components/profile/exchange-sheet");
const loadShare = () => import("@/components/profile/share-sheet");
const loadActions = () => import("@/components/profile/actions");

type Props = {
  /** Overlay da entrada do mascote. Fica fora do <main>, que durante a transição do QR ganha view-transition-name (stacking context próprio). */
  intro?: ReactNode;
  profile: UserProfile;
  /** Slug do perfil (usado nos eventos). */
  page: string;
  /** Endereço do QR (com ?v=1). */
  qrUrl: string;
  /** Endereço público do perfil, para copiar e compartilhar. */
  shareUrl: string;
  /** Texto do card de compartilhar, quebrado no servidor (shareCardText). */
  shareCardText: ShareCardText;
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
 * Liga (ou desliga) os nomes da View Transition do QR inline, só durante ela: fora da transição nenhum elemento ganha
 * stacking context ou camada própria por isso. Estilo inline direto nos elementos `[data-vt-name]` (e não um atributo
 * no <html>, que invalidaria o estilo da página inteira). O root fica sem nome (sem foto da página inteira) e o cartão
 * é recortado à altura da tela: a foto dele tem o tamanho da tela, não o do perfil inteiro. DESIGN.md "QR inline".
 */
function nameForTransition(on: boolean) {
  document.documentElement.style.viewTransitionName = on ? "none" : "";
  document.querySelectorAll<HTMLElement>("[data-vt-name]").forEach((el) => {
    el.style.viewTransitionName = on ? (el.dataset.vtName ?? "") : "";
    if (el.dataset.vtName === "profile-card") {
      el.style.maxHeight = on ? "100lvh" : "";
      el.style.overflow = on ? "clip" : "";
    }
  });
}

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
  shareCardText,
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
  // módulos baixados em ociosidade: a partir daí o QR já fica montado (escondido), pronto antes do primeiro toque
  const [warm, setWarm] = useState(false);
  const vtToken = useRef(0);

  // módulos sob demanda: o QR depois da ociosidade (ou ao abrir, ou no lg); sheets ao abrir
  const qr = useLazy(loadQr, warm || qrOpen || isLg);
  const exchange = useLazy(loadExchange, sheet === "exchange");
  const share = useLazy(loadShare, sheet === "share");
  useEffect(
    () =>
      preloadWhenIdle([
        loadQr,
        loadExchange,
        loadShare,
        loadActions,
        async () => setWarm(true),
      ]),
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
  // O commit dentro dela é síncrono (flushSync) e barato: o QR já está montado (e memoizado), a troca é só de classes.
  // Os view-transition-name só existem durante a transição (nameForTransition).
  function changeQr(open: boolean) {
    window.scrollTo({ top: 0, behavior: "instant" });
    const apply = () => flushSync(() => setQrOpen(open));
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }
    const token = ++vtToken.current;
    nameForTransition(true);
    const transition = document.startViewTransition(apply);
    // um toque no meio da transição começa outra: só a última tira os nomes
    void transition.finished.finally(() => {
      if (vtToken.current === token) nameForTransition(false);
    });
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
    saveContact(profile, shareUrl);
    savedContacts.mark(page);
    toast.show(
      "Contato pronto para salvar",
      "success",
      SAVE_INSTRUCTION[detectPlatform()],
    );
  }

  // o botão da capa sempre abre o sheet de compartilhar (prévia do card, atalhos, Baixar e Compartilhar)
  const handleShare = () => setSheet("share");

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
    // changeQr/handleShare só usam estado estável (setters)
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
      {/* isolate: o perfil é um stacking context próprio; nada dele (camadas, z-index) sobe acima dos sheets,
          que vão em portal no body */}
      <div
        className="isolate min-h-dvh bg-bg font-sans text-primary lg:bg-surface"
        style={brand}
      >
        {intro}
        {/* Fundo surface do QR aberto: camada fixa atrás do conteúdo, presente nos dois estados (transparente fechada).
            Na transição é o grupo profile-bg e só faz fade. Precisa existir no estado antigo: um nome que só aparece no
            estado novo entra no topo da pilha da View Transition e cobriria cartão e QR com um véu claro. */}
        <div
          data-vt-name="profile-bg"
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 -z-10 bg-surface lg:hidden ${qrOpen ? "" : "opacity-0"}`}
        />
        <div
          id={qrPanelId}
          inert={!qrOpen}
          data-vt-name="profile-qr"
          // fechado: fora do fluxo e invisível, mas com layout feito (abrir não cria a árvore de layout do SVG no toque)
          className={`lg:hidden ${qrOpen ? "" : "invisible absolute inset-x-0 top-0 -z-10 h-0 overflow-hidden"}`}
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
              {/* montado (e com a matriz calculada) desde a ociosidade */}
              {QrCode ? (
                <QrCode
                  value={qrUrl}
                  size={232}
                  label={qrLabel}
                  logo={profile.companyLogo}
                  logoBackground={profile.companyLogoBackground}
                  avatar={profile.avatar}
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
            data-vt-name="profile-card"
            className={`flex w-full max-w-[440px] min-w-0 flex-col ${qrOpen ? "max-lg:card-tactile max-lg:mx-screen max-lg:overflow-hidden max-lg:rounded-hero max-lg:bg-bg" : ""} lg:card-tactile lg:h-fit lg:overflow-hidden lg:rounded-hero lg:bg-bg lg:pb-8`}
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
            profile={profile}
            username={page}
            shareUrl={shareUrl}
            notify={toast.show}
            cardText={shareCardText}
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
