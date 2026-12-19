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
import { ContactRow } from "@/components/ui/contact-row";
import { Toast, useToast } from "@/components/ui/toast";
import { PRODUCT_NAME } from "@/lib/product";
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

  const brand = brandVars(profile.brandColor) as CSSProperties | undefined;

  return (
    <div className="min-h-dvh bg-bg font-sans text-primary" style={brand}>
      <div className="mx-auto flex w-full max-w-[960px] justify-center gap-10 px-screen pb-14 pt-4 lg:px-6 lg:pt-8">
        <main className="flex w-full max-w-[440px] min-w-0 flex-col gap-8">
          <div className="flex flex-col gap-6">
            <section aria-label={`Perfil de ${profile.name}`} className="flex flex-col gap-4">
              <div className="flex flex-col">
                {/* capa: a própria foto ampliada e desfocada; sem foto, o gradiente da cor da empresa */}
                <div className="relative h-40 overflow-hidden rounded-t-hero bg-linear-135 from-brand to-brand-deep">
                  {profile.avatar && (
                    <Image src={profile.avatar} alt="" fill priority sizes="440px" className="scale-125 object-cover object-top blur-2xl" />
                  )}
                  <div className="absolute right-3 top-3 flex items-center gap-2">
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
                </div>
                <div className="relative z-10 -mt-14 ml-5 flex size-28 items-center justify-center overflow-hidden rounded-card border-4 border-bg bg-surface-tint text-title text-accent-text">
                  {profile.avatar ? (
                    <Image src={profile.avatar} alt={profile.name} fill sizes="112px" className="object-cover object-top" />
                  ) : (
                    <span aria-hidden="true">{getInitials(profile.name)}</span>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-2 px-screen">
                <h1 className="line-clamp-2 text-display text-balance">{profile.name}</h1>
                <div className="flex flex-col text-body text-text-2">
                  {profile.role && <p>{nbHyphen(profile.role)}</p>}
                  <p className="flex items-center gap-2">
                    {profile.companyLogo && (
                      // eslint-disable-next-line @next/next/no-img-element -- SVG de marca, sem otimização
                      <img src={profile.companyLogo} alt="" className="h-5 w-auto shrink-0 object-contain" />
                    )}
                    <span>{nbHyphen(profile.company)}</span>
                  </p>
                </div>
              </div>
            </section>

            {contacts.length > 0 && (
              <ul className="flex flex-col gap-2">
                {contacts.map((c) => (
                  <li key={c.key} className="min-w-0">
                    <ContactRow href={c.href} external={c.external} icon={c.icon} label={c.label} value={c.value} />
                  </li>
                ))}
              </ul>
            )}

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
              Feito com {PRODUCT_NAME}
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
