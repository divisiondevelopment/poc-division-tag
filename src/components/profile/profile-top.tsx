import Image from "next/image";
import Link from "next/link";
import { BippoMascot } from "@/components/brand/BippoMascot";
import { PaletteSwitcher } from "@/components/layout/palette-switcher";
import { CoverActions } from "@/components/profile/profile-ui";
import { CompareFlags } from "@/components/profile/compare-flags";
import { Cover } from "@/components/profile/cover";
import { getInitials, nbHyphen } from "@/components/profile/format";
import { blurProps } from "@/lib/blur";
import { resolveCover } from "@/lib/cover";
import type { CoverStyle, UserProfile } from "@/types";

/** SVG não passa pelo otimizador do next/image (ignora query string). */
const isSvg = (src: string) => src.split(/[?#]/)[0].toLowerCase().endsWith(".svg");

type Props = {
  profile: UserProfile;
  /** Sobrescreve profile.coverStyle (usado em /lab/capas). */
  coverStyle?: CoverStyle;
  /** Foto acima da dobra (página do perfil): carrega com prioridade. */
  priorityImage?: boolean;
  /** Botões de compartilhar e QR sobre a capa (só na página do perfil, dentro do ProfileShell). */
  interactive?: boolean;
  /** Paletas do seletor de teste, ao lado do mascote (só com NEXT_PUBLIC_PALETTE_SWITCHER=true; a página lê o CSS no servidor). */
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
          <div className="absolute left-5 top-[max(1.25rem,env(safe-area-inset-top))] flex h-11 items-center gap-2">
            {/* destino do voo da entrada (MascotIntro); a área de toque cresce 4 px por lado sem mexer no layout */}
            <Link href="/" aria-label="Feito com Bippo" className="-m-1 flex shrink-0 rounded-full p-1">
              <span data-intro-slot className="flex">
                <BippoMascot size={32} tone="neutral" on="brand" />
              </span>
            </Link>
            {palettes && <PaletteSwitcher palettes={palettes} inline />}
          </div>
        )}
        {interactive && <CoverActions />}
      </div>
      <div className="relative flex flex-col gap-4 px-screen lg:px-6">
        <div style={{ marginTop: "calc(var(--avatar-size) / -2)" }} className="relative z-10 flex size-(--avatar-size) items-center justify-center overflow-hidden rounded-card [:root[data-avatar=circle]_&]:rounded-full border-4 border-bg bg-brand-tint text-title text-brand-text">
          {profile.avatar ? (
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              sizes="(min-width: 1024px) 136px, 120px"
              priority={priorityImage}
              {...blurProps(profile.avatar)}
              className="object-cover object-top"
            />
          ) : (
            <span aria-hidden="true">{getInitials(profile.name)}</span>
          )}
        </div>
        {profile.companyLogo && (
          <div
            className={`absolute right-screen top-[calc(var(--logo-h)/-2)] z-10 box-border flex h-(--logo-h) w-(--logo-w) items-center justify-center rounded-chip border-4 border-bg px-4 py-3 lg:right-6 ${profile.companyLogoBackground === "light" ? "bg-bg" : "bg-brand [:root[data-plate=deep]_&]:bg-(--color-brand-deep)"}`}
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
        )}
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
