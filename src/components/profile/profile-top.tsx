import Image from "next/image";
import { CoverActions } from "@/components/profile/profile-ui";
import { Cover } from "@/components/profile/cover";
import { getInitials, nbHyphen } from "@/components/profile/format";
import { blurProps } from "@/lib/blur";
import { resolveCover } from "@/lib/cover";
import type { CoverStyle, UserProfile } from "@/types";

type Props = {
  profile: UserProfile;
  /** Sobrescreve profile.coverStyle (usado em /lab/capas). */
  coverStyle?: CoverStyle;
  /** Foto acima da dobra (página do perfil): carrega com prioridade. */
  priorityImage?: boolean;
  /** Botões de compartilhar e QR sobre a capa (só na página do perfil, dentro do ProfileShell). */
  interactive?: boolean;
};

/** Topo do perfil: capa em gradiente (160) na largura total do contêiner, foto quadrada de 112 sobre a capa, nome, cargo e empresa na margem de tela. */
export function ProfileTop({
  profile,
  coverStyle,
  priorityImage = false,
  interactive = false,
}: Props) {
  const cover = resolveCover(
    coverStyle ?? profile.coverStyle,
    profile.brandColor,
  );

  return (
    <section aria-label={`Perfil de ${profile.name}`} className="flex flex-col">
      <div className="relative h-40 overflow-hidden bg-surface-tint">
        <Cover cover={cover} />
        {interactive && <CoverActions />}
      </div>
      <div className="flex flex-col gap-4 px-screen lg:px-6">
        <div className="relative z-10 -mt-14 flex size-28 items-center justify-center overflow-hidden rounded-card border-4 border-bg bg-surface-tint text-title text-accent-text">
          {profile.avatar ? (
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              sizes="104px"
              priority={priorityImage}
              {...blurProps(profile.avatar)}
              className="object-cover object-top"
            />
          ) : (
            <span aria-hidden="true">{getInitials(profile.name)}</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="line-clamp-2 text-display text-balance">
            {profile.name}
          </h1>
          <div className="flex flex-col text-body text-text-2">
            {profile.role && <p>{nbHyphen(profile.role)}</p>}
            <p className="flex items-center gap-2">
              {profile.companyLogo && (
                // eslint-disable-next-line @next/next/no-img-element -- SVG de marca, sem otimização
                <img
                  src={profile.companyLogo}
                  alt=""
                  className="h-5 w-auto shrink-0 object-contain"
                />
              )}
              <span>{nbHyphen(profile.company)}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
