"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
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
  QrCodeIcon,
  ShareNetworkIcon,
  UserPlusIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { LinkRow } from "@/components/ui/link-row";
import { QuickTile } from "@/components/ui/quick-tile";
import { Toast, useToast } from "@/components/ui/toast";
import { brandVars } from "@/lib/brand";
import { copyLink, saveContact, shareProfile } from "@/components/profile/actions";
import { EventTracker } from "@/components/profile/event-tracker";
import { ExchangeSheet } from "@/components/profile/exchange-sheet";
import { displayUrl, formatPhone, getInitials, mapsUrl, nbHyphen, whatsappUrl } from "@/components/profile/format";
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
  const toast = useToast();
  const close = () => setSheet(null);

  const tiles = [
    profile.phone && {
      key: "whatsapp",
      href: whatsappUrl(profile.phone),
      external: true,
      icon: <WhatsappLogoIcon size={24} aria-hidden="true" />,
      label: "WhatsApp",
      detail: formatPhone(profile.phone),
    },
    profile.phone && {
      key: "call",
      href: `tel:+${profile.phone}`,
      icon: <PhoneIcon size={24} aria-hidden="true" />,
      label: "Ligar",
      detail: formatPhone(profile.phone),
    },
    profile.email && {
      key: "email",
      href: `mailto:${profile.email}`,
      icon: <EnvelopeSimpleIcon size={24} aria-hidden="true" />,
      label: "Email",
      detail: profile.email,
    },
    profile.location && {
      key: "location",
      href: mapsUrl(profile.location),
      external: true,
      icon: <MapPinIcon size={24} aria-hidden="true" />,
      label: "Localização",
      detail: profile.location,
    },
  ].filter((t) => !!t);

  const brand = brandVars(profile.brandColor) as CSSProperties | undefined;

  return (
    <div className="min-h-dvh bg-bg font-sans text-primary" style={brand}>
      <div className="mx-auto flex w-full max-w-[960px] justify-center gap-10 px-screen pb-14 pt-4 lg:px-6 lg:pt-8">
        <main className="flex w-full max-w-[440px] min-w-0 flex-col gap-8">
          <div className="flex flex-col gap-3">
            <header className="flex items-center justify-between gap-4 pb-3">
              {profile.companyLogo ? (
                // eslint-disable-next-line @next/next/no-img-element -- SVG de marca, sem otimização
                <img src={profile.companyLogo} alt={profile.company} className="h-7 w-auto max-w-[200px] object-contain object-left" />
              ) : (
                <span className="truncate text-section">{profile.company}</span>
              )}
              <div className="flex items-center gap-2">
                <IconButton
                  label="Compartilhar perfil"
                  icon={<ShareNetworkIcon size={24} aria-hidden="true" />}
                  onClick={() => setSheet("share")}
                />
                <IconButton
                  label="Mostrar QR code"
                  className="lg:hidden"
                  icon={<QrCodeIcon size={24} aria-hidden="true" />}
                  onClick={() => setSheet("share")}
                />
              </div>
            </header>

            <section
              aria-label={`Perfil de ${profile.name}`}
              className="flex flex-col gap-6 rounded-hero bg-linear-135 from-brand to-brand-deep p-6 text-on-brand"
            >
              <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-full bg-surface-tint text-title text-accent-text">
                {profile.avatar ? (
                  <Image src={profile.avatar} alt={profile.name} fill priority sizes="96px" className="object-cover object-top" />
                ) : (
                  <span aria-hidden="true">{getInitials(profile.name)}</span>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <h1 className="text-display text-balance">{profile.name}</h1>
                <div className="flex flex-col">
                  {profile.role && <p className="text-secondary">{nbHyphen(profile.role)}</p>}
                  <p className="text-body font-semibold">{nbHyphen(profile.company)}</p>
                </div>
              </div>
            </section>

            <div className="flex flex-col gap-3">
              <Button
                icon={<UserPlusIcon size={20} aria-hidden="true" />}
                onClick={() => {
                  saveContact(profile);
                  toast.show("Contato salvo");
                }}
              >
                Salvar contato
              </Button>
              <Button variant="secondary" icon={<ArrowsLeftRightIcon size={20} aria-hidden="true" />} onClick={() => setSheet("exchange")}>
                Trocar contato
              </Button>
            </div>

            {tiles.length > 0 && (
              <ul className="grid grid-cols-2 gap-3">
                {tiles.map((t) => (
                  <li key={t.key} className="min-w-0">
                    <QuickTile href={t.href} external={t.external} icon={t.icon} label={t.label} detail={t.detail} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {profile.socialLinks.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-section">Links</h2>
              <ul className="divide-y divide-border rounded-card bg-surface px-4">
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
              </ul>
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
              Feito com Division Tag
            </Link>
          </footer>
        </main>

        <aside className="sticky top-8 hidden h-fit w-[440px] shrink-0 flex-col items-center gap-6 rounded-card bg-surface p-10 lg:flex">
          <QrCode value={qrUrl} size={280} label={`QR code do perfil de ${profile.name}`} />
          <p className="text-section">Aponte a câmera para salvar</p>
        </aside>
      </div>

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
        qrUrl={qrUrl}
        onCopy={() => {
          close();
          void copyLink(shareUrl).then((ok) =>
            ok ? toast.show("Link copiado") : toast.show("Não foi possível copiar", "error"),
          );
        }}
        onShare={async () => {
          const result = await shareProfile(profile, shareUrl);
          if (result === "copied") toast.show("Link copiado");
          if (result !== "none") close();
        }}
      />
      <Toast message={toast.message} tone={toast.tone} />
      <EventTracker page={page} />
    </div>
  );
}
