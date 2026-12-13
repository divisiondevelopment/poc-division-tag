"use client";

import { ArrowsLeftRightIcon, UserPlusIcon } from "@phosphor-icons/react";
import { BadgeScene } from "@/components/badge/badge-scene";
import { ActionRow, ShareButton } from "@/components/profile/styles/cracha/action-grid";
import { ContactList } from "@/components/profile/styles/cracha/contact-list";
import { SocialLinks } from "@/components/profile/styles/cracha/social-links";
import { ProfileFooter } from "@/components/profile/shared/profile-footer";
import { ContactExchangeForm } from "@/components/profile/shared/contact-exchange-form";
import { ICON_SIZE, ctaPrimaryClass, ctaSecondaryClass, sectionTitleClass } from "@/components/profile/shared/styles";
import { ProfileModules } from "@/components/profile/shared/modules/modules-renderer";
import { crachaModules } from "@/components/profile/styles/cracha/modules";
import { getInitials } from "@/components/profile/shared/format";
import { useProfileActions } from "@/components/profile/shared/use-profile-actions";
import type { UserProfile } from "@/types";

export default function CrachaProfile({
  profile,
  page,
  qrUrl,
}: {
  profile: UserProfile;
  page: string;
  qrUrl: string;
}) {
  const { showExchange, openExchange, closeExchange, saveContact } = useProfileActions(profile);

  return (
    <>
      {/* Exchange form — fullscreen overlay */}
      {showExchange && (
        <ContactExchangeForm
          profileName={profile.name}
          page={page}
          profileAvatar={profile.avatar}
          profileAvatarFallback={getInitials(profile.name)}
          onBack={closeExchange}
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

          {/* Mesma largura do crachá (mobile: viewport − 2 gutters, máx. 400; desktop: 360) */}
          <div className="mx-auto mt-[var(--gap-group)] grid w-[min(calc(100vw-2*var(--gutter)),400px)] grid-cols-2 gap-[var(--gap-group)] lg:w-[360px]">
            <button type="button" onClick={openExchange} className={ctaPrimaryClass}>
              <ArrowsLeftRightIcon size={ICON_SIZE} weight="bold" aria-hidden="true" />
              Trocar contato
            </button>
            <button type="button" onClick={saveContact} className={ctaSecondaryClass}>
              <UserPlusIcon size={ICON_SIZE} weight="bold" aria-hidden="true" />
              Salvar contato
            </button>
          </div>
        </div>

        {/* Direita: ações, sobre, redes, contato. lg:pt alinha com o topo do crachá
            (cordão 140 + pendurada 58). */}
        <div className="mx-auto mt-[var(--gap-between)] flex w-full max-w-[440px] flex-col gap-[var(--gap-section)] px-[var(--gutter)] pb-[calc(var(--space-9)+env(safe-area-inset-bottom))] lg:mx-0 lg:mt-0 lg:max-w-none lg:px-0 lg:pb-12 lg:pt-[var(--badge-offset)]">
          <ActionRow profile={{ phone: profile.phone, email: profile.email, location: profile.location }} />

          {profile.bio && (
            <section className="flex flex-col gap-[var(--gap-title)]">
              <h2 className={sectionTitleClass}>Sobre</h2>
              <p className="text-body text-ice-85">{profile.bio}</p>
            </section>
          )}

          {profile.socialLinks.length > 0 && (
            <section className="flex flex-col gap-[var(--gap-title)]">
              <h2 className={sectionTitleClass}>Redes</h2>
              <SocialLinks links={profile.socialLinks} />
            </section>
          )}

          <ProfileModules modules={profile.modules} skin={crachaModules} />

          {(profile.phone || profile.email || profile.location) && (
            <section className="flex flex-col gap-[var(--gap-title)]">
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
