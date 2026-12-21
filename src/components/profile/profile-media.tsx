import type { CSSProperties } from "react";
import Image from "next/image";
import { getInitials } from "@/components/profile/format";
import { blurProps } from "@/lib/blur";
import type { UserProfile } from "@/types";

/** SVG não passa pelo otimizador do next/image (ignora query string). */
const isSvg = (src: string) => src.split(/[?#]/)[0].toLowerCase().endsWith(".svg");

/**
 * Foto do perfil: quadrado de `--avatar-size` (definido pelo contêiner), raio card, contorno de 4 em bg; sem foto, iniciais.
 * Usada no topo do perfil e no card de compartilhar. O posicionamento (metade sobre a capa) vem de quem usa.
 */
export function ProfileAvatar({
  profile,
  sizes,
  priority = false,
  className = "",
  style,
}: {
  profile: Pick<UserProfile, "name" | "avatar">;
  /** `sizes` do next/image, no tamanho exibido. */
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={`relative z-10 flex size-(--avatar-size) shrink-0 items-center justify-center overflow-hidden rounded-card [:root[data-avatar=circle]_&]:rounded-full border-4 border-bg bg-brand-tint text-title text-brand-text ${className}`}
    >
      {profile.avatar ? (
        <Image
          src={profile.avatar}
          alt={profile.name}
          fill
          sizes={sizes}
          priority={priority}
          {...blurProps(profile.avatar)}
          className="object-cover object-top"
        />
      ) : (
        <span aria-hidden="true">{getInitials(profile.name)}</span>
      )}
    </div>
  );
}

/**
 * Placa do logo da empresa: `--logo-h` x `--logo-w`, fundo brand (ou bg com companyLogoBackground = light), contorno de 4
 * em bg, raio chip; o logo se ajusta com object-contain. Posição e padding vêm de quem usa. Sem logo, não renderiza.
 */
export function CompanyLogoPlate({
  profile,
  className = "",
}: {
  profile: Pick<UserProfile, "company" | "companyLogo" | "companyLogoBackground">;
  className?: string;
}) {
  if (!profile.companyLogo) return null;
  return (
    <div
      className={`z-10 box-border flex h-(--logo-h) w-(--logo-w) items-center justify-center rounded-chip border-4 border-bg ${profile.companyLogoBackground === "light" ? "bg-bg" : "bg-brand [:root[data-plate=deep]_&]:bg-(--color-brand-deep)"} ${className}`}
    >
      <Image
        src={profile.companyLogo}
        alt={`Logo ${profile.company}`}
        width={112}
        height={56}
        unoptimized={isSvg(profile.companyLogo)}
        className="size-full object-contain"
      />
    </div>
  );
}
