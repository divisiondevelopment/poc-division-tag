"use client";

import { useState } from "react";
import { ArrowLeftRight, UserPlus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ActionGrid, ShareButton } from "@/components/profile/action-grid";
import { SocialLinks, linkRowClass, LinkRowContent } from "@/components/profile/social-links";
import { GlobeIcon } from "@/components/profile/icons";
import { ICON, primaryButtonClass, secondaryButtonClass } from "@/components/profile/styles";
import { ContactExchangeForm } from "@/components/profile/contact-exchange-form";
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

export function ProfileCard({ profile, page }: { profile: UserProfile; page: string }) {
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

      <div className="relative w-full max-w-[420px] lg:w-[420px] lg:flex-none">
        {/* Brilho azul atrás do avatar */}
        <div className="glow-avatar" aria-hidden="true" />

        <section className="relative flex h-full flex-col gap-6 rounded-card border border-line bg-glass p-6 shadow-glass backdrop-blur-glass">
          {/* Compartilhar */}
          <div className="absolute right-4 top-4">
            <ShareButton
              profile={{ name: profile.name, role: profile.role, company: profile.company }}
            />
          </div>

          {/* Identidade */}
          <div className="reveal flex flex-col items-center gap-4 text-center">
            <div className="rounded-full border-2 border-brand p-1">
              <Avatar
                src={profile.avatar}
                alt={profile.name}
                fallback={getInitials(profile.name)}
                size="xl"
                imageClassName="object-top"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-display text-name font-bold text-ice">{profile.name}</h1>
              <p className="text-balance text-role text-ice-70">
                {profile.role}
                {profile.role && profile.company && <span className="mx-2 text-ice-50">·</span>}
                {profile.company}
              </p>
            </div>
            {profile.bio && (
              <p className="max-w-[34ch] text-balance text-body text-ice-70">{profile.bio}</p>
            )}
          </div>

          {/* Ações principais */}
          <div className="reveal flex flex-col gap-3" style={{ animationDelay: "60ms" }}>
            <button onClick={handleSaveContact} className={primaryButtonClass}>
              <UserPlus {...ICON} />
              Salvar Contato
            </button>
            <button onClick={() => setShowExchange(true)} className={secondaryButtonClass}>
              <ArrowLeftRight {...ICON} />
              Trocar Contato
            </button>
          </div>

          {/* Ações rápidas */}
          <div className="reveal" style={{ animationDelay: "120ms" }}>
            <ActionGrid profile={{ phone: profile.phone, location: profile.location }} />
          </div>

          {/* Links */}
          <div className="reveal" style={{ animationDelay: "180ms" }}>
            <SocialLinks
              links={profile.socialLinks}
              leading={
                profile.website ? (
                  <li>
                    <button
                      onClick={() =>
                        window.open(profile.website, "_blank", "noopener,noreferrer")
                      }
                      className={linkRowClass}
                    >
                      <LinkRowContent icon={<GlobeIcon />} label="Visitar Site" />
                    </button>
                  </li>
                ) : undefined
              }
            />
          </div>
        </section>
      </div>
    </>
  );
}
