"use client";

import Image from "next/image";
import { QrCodeIcon, ShareNetworkIcon } from "@phosphor-icons/react";
import { IconButton } from "@/components/ui/icon-button";
import { CoverMesh } from "@/components/profile/cover-mesh";
import { getInitials, nbHyphen } from "@/components/profile/format";
import { resolveCover } from "@/lib/cover";
import type { CoverStyle, UserProfile } from "@/types";

type Props = {
  profile: UserProfile;
  /** Sobrescreve profile.coverStyle (usado em /lab/capas). */
  coverStyle?: CoverStyle;
  /** Compartilhar e QR abrem o mesmo sheet. */
  onShare: () => void;
};

/** Topo do perfil: capa (160), foto quadrada de 112 sobre a capa, nome, cargo e empresa. */
export function ProfileTop({ profile, coverStyle, onShare }: Props) {
  const cover = resolveCover(coverStyle ?? profile.coverStyle, !!profile.avatar);

  return (
    <section aria-label={`Perfil de ${profile.name}`} className="flex flex-col gap-4">
      <div className="flex flex-col">
        <div className="relative h-40 overflow-hidden rounded-t-hero bg-surface-tint">
          {cover.kind === "photo" && profile.avatar ? (
            <Image src={profile.avatar} alt="" fill priority sizes="440px" className="scale-125 object-cover object-top blur-2xl" />
          ) : (
            cover.kind === "mesh" && <CoverMesh colors={cover.colors} />
          )}
          {/* botões com fundo surface sólido: legíveis sobre qualquer capa */}
          <div className="absolute right-3 top-3 flex items-center gap-2">
            <IconButton label="Compartilhar perfil" icon={<ShareNetworkIcon size={24} aria-hidden="true" />} onClick={onShare} />
            <IconButton
              label="Mostrar QR code"
              className="lg:hidden"
              icon={<QrCodeIcon size={24} aria-hidden="true" />}
              onClick={onShare}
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
  );
}
