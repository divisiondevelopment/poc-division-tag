"use client";

import { useState } from "react";
import { ArrowsLeftRightIcon, UserPlusIcon } from "@phosphor-icons/react";
import { BadgeScene } from "@/components/badge/badge-scene";
import { ActionRow, ShareButton } from "@/components/profile/action-grid";
import { ContactList } from "@/components/profile/contact-list";
import { SocialLinks } from "@/components/profile/social-links";
import { ProfileFooter } from "@/components/profile/profile-footer";
import { ContactExchangeForm } from "@/components/profile/contact-exchange-form";
import { ICON_SIZE, ctaPrimaryClass, ctaSecondaryClass, sectionTitleClass } from "@/components/profile/styles";
import type { UserProfile } from "@/types";

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function buildVCard(
  profile: Pick<UserProfile, "name" | "role" | "company" | "email" | "phone" | "website">
): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    profile.company ? `ORG:${profile.company}` : null,
    profile.role ? `TITLE:${profile.role}` : null,
    profile.email ? `EMAIL:${profile.email}` : null,
    profile.phone ? `TEL:+${profile.phone}` : null,
    profile.website ? `URL:${profile.website}` : null,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");
}

export function ProfileCard({
  profile,
  page,
  qrUrl,
}: {
  profile: UserProfile;
  page: string;
  qrUrl: string;
}) {
  const [showExchange, setShowExchange] = useState(false);

  function handleSaveContact() {
    const blob = new Blob([buildVCard(profile)], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.name.replace(/\s+/g, "_")}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      {/* Exchange form — fullscreen overlay */}
      {showExchange && (
        <ContactExchangeForm
          profileName={profile.name}
          page={page}
          profileAvatar={profile.avatar}
          profileAvatarFallback={getInitials(profile.name)}
          onBack={() => setShowExchange(false)}
        />
      )}

      {/* Compartilhar: canto superior direito da página, fora do crachá */}
      <ShareButton
        profile={{ name: profile.name, role: profile.role, company: profile.company }}
        className="absolute right-4 top-4 z-20"
      />

      <div className="mx-auto w-full max-w-[960px] lg:grid lg:grid-cols-2 lg:items-start lg:gap-12 lg:px-8">
        {/* Esquerda: cena do crachá + CTAs (sticky no desktop; o cordão entra pelo topo da viewport) */}
        <div className="lg:sticky lg:top-0">
          <BadgeScene
            name={profile.name}
            role={profile.role}
            company={profile.company}
            companyLogo={profile.companyLogo}
            avatar={profile.avatar}
            qrUrl={qrUrl}
          />

          {/* Mesma largura do crachá (mobile: viewport − 32, máx. 400; desktop: 360) */}
          <div className="mx-auto mt-4 grid w-[min(calc(100vw-32px),400px)] grid-cols-2 gap-3 lg:w-[360px]">
            <button type="button" onClick={() => setShowExchange(true)} className={ctaPrimaryClass}>
              <ArrowsLeftRightIcon size={ICON_SIZE} weight="bold" aria-hidden="true" />
              Trocar contato
            </button>
            <button type="button" onClick={handleSaveContact} className={ctaSecondaryClass}>
              <UserPlusIcon size={ICON_SIZE} weight="bold" aria-hidden="true" />
              Salvar contato
            </button>
          </div>
        </div>

        {/* Direita: ações, sobre, redes, contato. lg:pt alinha com o topo do crachá
            (cordão 140 + pendurada 58). */}
        <div className="mx-auto mt-8 flex w-full max-w-[432px] flex-col gap-8 px-4 pb-[calc(48px+env(safe-area-inset-bottom))] lg:mx-0 lg:mt-0 lg:max-w-none lg:px-0 lg:pb-12 lg:pt-[198px]">
          <ActionRow profile={{ phone: profile.phone, email: profile.email, location: profile.location }} />

          {profile.bio && (
            <section className="flex flex-col gap-3">
              <h2 className={sectionTitleClass}>Sobre</h2>
              <p className="text-body text-ice-85">{profile.bio}</p>
            </section>
          )}

          {profile.socialLinks.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className={sectionTitleClass}>Redes</h2>
              <SocialLinks links={profile.socialLinks} />
            </section>
          )}

          {(profile.phone || profile.email || profile.location) && (
            <section className="flex flex-col gap-3">
              <h2 className={sectionTitleClass}>Contato</h2>
              <ContactList profile={{ phone: profile.phone, email: profile.email, location: profile.location }} />
            </section>
          )}

          <ProfileFooter className="pt-2" />
        </div>
      </div>
    </>
  );
}
