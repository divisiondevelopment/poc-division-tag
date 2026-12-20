"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import {
  ArrowsLeftRightIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  GlobeIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  PhoneIcon,
  UserPlusIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";
import { LinkRow } from "@/components/ui/link-row";
import { ProfileTop } from "@/components/profile/profile-top";
import { ContactRow } from "@/components/ui/contact-row";
import { Toast, useToast } from "@/components/ui/toast";
import { PRODUCT_NAME } from "@/lib/product";
import { brandVars } from "@/lib/brand";
import { copyLink, saveContact, shareProfile } from "@/components/profile/actions";
import { FloatingActions } from "@/components/profile/floating-actions";
import { EventTracker } from "@/components/profile/event-tracker";
import { ExchangeSheet } from "@/components/profile/exchange-sheet";
import { displayUrl, formatPhone, mapsUrl, whatsappUrl } from "@/components/profile/format";
import { ProfileModules } from "@/components/profile/modules/profile-modules";
import { QrCode } from "@/components/profile/qr-code";
import { ShareSheet } from "@/components/profile/share-sheet";
import type { UserProfile } from "@/types";

const PLATFORM_ICONS: Record<string, typeof GlobeIcon> = {
  linkedin: LinkedinLogoIcon,
  instagram: InstagramLogoIcon,
  github: GithubLogoIcon,
  website: GlobeIcon,
};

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

  const contacts = [
    profile.phone && {
      key: "whatsapp",
      href: whatsappUrl(profile.phone),
      external: true,
      icon: <WhatsappLogoIcon size={24} aria-hidden="true" />,
      label: "WhatsApp",
      value: formatPhone(profile.phone),
    },
    profile.phone && {
      key: "phone",
      href: `tel:+${profile.phone}`,
      icon: <PhoneIcon size={24} aria-hidden="true" />,
      label: "Telefone",
      value: formatPhone(profile.phone),
    },
    profile.email && {
      key: "email",
      href: `mailto:${profile.email}`,
      icon: <EnvelopeSimpleIcon size={24} aria-hidden="true" />,
      label: "Email",
      value: profile.email,
    },
    profile.location && {
      key: "location",
      href: mapsUrl(profile.location),
      external: true,
      icon: <MapPinIcon size={24} aria-hidden="true" />,
      label: "Localização",
      value: profile.location,
    },
  ].filter((c) => !!c);

  function handleSave() {
    saveContact(profile);
    toast.show("Contato salvo");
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
        <main className={`flex w-full max-w-[440px] min-w-0 flex-col gap-6 [view-transition-name:profile-card] ${qrOpen ? "max-lg:card-tactile max-lg:mx-screen max-lg:overflow-hidden max-lg:rounded-hero max-lg:bg-bg" : ""} lg:card-tactile lg:h-fit lg:overflow-hidden lg:rounded-hero lg:bg-bg lg:pb-8`}>
          <ProfileTop
            profile={profile}
            onShare={handleShare}
            qr={{ open: qrOpen, onToggle: () => changeQr(!qrOpen), buttonRef: qrButton, panelId: qrPanelId }}
          />

          <div className="flex flex-col gap-8 px-screen lg:px-6">
            {contacts.length > 0 && (
              <ul className="flex flex-col gap-2">
                {contacts.map((c) => (
                  <li key={c.key} className="min-w-0">
                    <ContactRow href={c.href} external={c.external} icon={c.icon} label={c.label} value={c.value} />
                  </li>
                ))}
              </ul>
            )}

            {profile.socialLinks.length > 0 && (
              <section className="flex flex-col gap-4">
                <h2 className="text-section">Links</h2>
                <Card as="ul" className="divide-y divide-border overflow-hidden px-4">
                  {profile.socialLinks.map((link) => {
                    const Icon = PLATFORM_ICONS[link.platform.toLowerCase()] ?? GlobeIcon;
                    return (
                      <li key={link.platform}>
                        <LinkRow
                          href={link.url}
                          icon={<Icon size={24} aria-hidden="true" />}
                          label={link.label ?? link.platform}
                          detail={displayUrl(link.url)}
                        />
                      </li>
                    );
                  })}
                </Card>
              </section>
            )}

            {profile.bio && (
              <section className="flex flex-col gap-4">
                <h2 className="text-section">Sobre</h2>
                <p className="text-body text-text-2">{profile.bio}</p>
              </section>
            )}

            <ProfileModules modules={profile.modules} />

            <footer className="pt-4 text-center text-caption text-text-2">
              <Link href="/division-tag" className="hover:underline">
                Feito com {PRODUCT_NAME}
              </Link>
            </footer>
          </div>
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
      />

      <ExchangeSheet
        open={sheet === "exchange"}
        onClose={close}
        profileName={profile.name}
        page={page}
        onSent={() => {
          close();
          toast.show("Dados enviados");
        }}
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
      <Toast message={toast.message} tone={toast.tone} />
      <EventTracker page={page} />
    </div>
  );
}
