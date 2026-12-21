import Link from "next/link";
import { BippoMascot } from "@/components/brand/BippoMascot";
import { PaletteSwitcher } from "@/components/layout/palette-switcher";
import { CoverActions } from "@/components/profile/profile-ui";
import { CompareFlags } from "@/components/profile/compare-flags";
import { Cover } from "@/components/profile/cover";
import { nbHyphen } from "@/components/profile/format";
import { CompanyLogoPlate, ProfileAvatar } from "@/components/profile/profile-media";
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
  /** Paletas do seletor de teste, no grupo da direita da capa antes de compartilhar (só com NEXT_PUBLIC_PALETTE_SWITCHER=true; a página lê o CSS no servidor). */
  palettes?: string[];
};

/** Topo do perfil: capa em gradiente (160) na largura total do contêiner, foto quadrada de 128 (144 no lg) sobre a capa, nome, cargo e empresa na margem de tela. */
export function ProfileTop({
  profile,
  coverStyle,
  priorityImage = false,
  interactive = false,
  palettes,
}: Props) {
  const cover = resolveCover(
    coverStyle ?? profile.coverStyle,
    profile.brandColor,
  );

  return (
    <section
      aria-label={`Perfil de ${profile.name}`}
      // tamanhos fixos (mobile / lg): avatar 128 / 144, placa 88x152 / 96x168. O centro do avatar e o da placa ficam na borda inferior da capa: as duas posições saem de --avatar-size e --logo-h
      className="flex flex-col [--avatar-size:8rem] [--logo-h:5.5rem] [--logo-w:9.5rem] lg:[--avatar-size:9rem] lg:[--logo-h:6rem] lg:[--logo-w:10.5rem]"
    >
      {interactive && <CompareFlags />}
      <div className="relative h-40 overflow-hidden bg-brand-tint">
        <Cover cover={cover} />
        {interactive && (
          <div className="absolute left-5 top-[max(1.25rem,env(safe-area-inset-top))] flex h-11 items-center">
            {/* destino do voo da entrada (MascotIntro); a área de toque cresce 4 px por lado sem mexer no layout */}
            <Link href="/" aria-label="Feito com Bippo" className="-m-1 flex shrink-0 rounded-full p-1">
              <span data-intro-slot className="flex">
                <BippoMascot size={32} tone="neutral" on="brand" />
              </span>
            </Link>
          </div>
        )}
        {interactive && (
          <CoverActions leading={palettes && <PaletteSwitcher palettes={palettes} inline />} />
        )}
      </div>
      <div className="relative flex flex-col gap-4 px-screen lg:px-6">
        <ProfileAvatar
          profile={profile}
          sizes="(min-width: 1024px) 136px, 120px"
          priority={priorityImage}
          style={{ marginTop: "calc(var(--avatar-size) / -2)" }}
        />
        <CompanyLogoPlate
          profile={profile}
          className="absolute right-screen top-[calc(var(--logo-h)/-2)] px-4 py-3 lg:right-6"
        />
        <div className="flex flex-col gap-2">
          <h1 className="line-clamp-2 text-display text-balance">
            {profile.name}
          </h1>
          <div className="flex flex-col text-body text-text-2">
            {profile.role && <p>{nbHyphen(profile.role)}</p>}
            <p>{nbHyphen(profile.company)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
