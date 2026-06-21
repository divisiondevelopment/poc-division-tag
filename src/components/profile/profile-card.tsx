"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ActionGrid } from "@/components/profile/action-grid";
import { SocialLinks } from "@/components/profile/social-links";
import { ContactExchangeForm } from "@/components/profile/contact-exchange-form";
import { QrModal } from "@/components/profile/qr-modal";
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

export function ProfileCard({ profile }: { profile: UserProfile }) {
  const [showExchange, setShowExchange] = useState(false);
  const [showQr, setShowQr] = useState(false);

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
      {showQr && <QrModal onClose={() => setShowQr(false)} />}

      {/* Exchange form — fullscreen overlay */}
      {showExchange && (
        <ContactExchangeForm
          profileName={profile.name}
          profileAvatar={profile.avatar}
          profileAvatarFallback={getInitials(profile.name)}
          onBack={() => setShowExchange(false)}
        />
      )}

      {/* Profile card */}
      <div className="relative w-full max-w-[400px] mt-14">
        {/* Floating avatar */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-10">
          <Avatar
            src={profile.avatar}
            alt={profile.name}
            fallback={getInitials(profile.name)}
            size="xl"
            className="ring-4 ring-white shadow-lg"
            imageClassName="object-top"
          />
        </div>

        {/* Card */}
        <div className="bg-white rounded-t-3xl shadow-[0_4px_40px_rgba(10,23,48,0.10)] px-6 pb-6 pt-12">
          {/* Identity */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[#0A1730] leading-tight tracking-tight">
              {profile.name}
            </h1>
            <p className="text-[#7A90B0] text-base mt-1 font-medium">
              {profile.role}
              {profile.company && (
                <>
                  <span className="mx-2 opacity-40">·</span>
                  {profile.company}
                </>
              )}
            </p>
          </div>

          <Separator className="mt-4" />

          {/* Trocar Contato */}
          <button
            onClick={() => setShowExchange(true)}
            className="mt-4 w-full flex items-center justify-center gap-2.5 py-3.5 rounded-lg bg-[#174EBC] text-white text-base font-semibold hover:bg-[#1247A3] transition-colors"
          >
            <ArrowLeftRight size={18} />
            Trocar Contato
          </button>

          {/* Primary action buttons */}
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={handleSaveContact}
              className="w-full py-3.5 rounded-lg bg-[#174EBC] text-white text-base font-semibold hover:bg-[#1247A3] transition-colors"
            >
              Salvar Contato
            </button>

            {profile.website && (
              <button
                onClick={() =>
                  window.open(profile.website, "_blank", "noopener,noreferrer")
                }
                className="w-full py-3.5 rounded-lg border border-[#174EBC] text-[#174EBC] text-base font-semibold hover:bg-[#174EBC] hover:text-white transition-colors"
              >
                Visitar Site
              </button>
            )}
          </div>

          {/* Action grid */}
          <div className="mt-4">
            <ActionGrid
              profile={{
                name: profile.name,
                role: profile.role,
                company: profile.company,
                phone: profile.phone,
                email: profile.email,
                website: profile.website,
                location: profile.location,
              }}
              onOpenQr={() => setShowQr(true)}
            />
          </div>

          {/* Social links */}
          {profile.socialLinks.length > 0 && (
            <div className="mt-4">
              <SocialLinks links={profile.socialLinks} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
