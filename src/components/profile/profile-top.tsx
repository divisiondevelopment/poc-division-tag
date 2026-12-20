"use client";

import type { Ref } from "react";
import Image from "next/image";
import { QrCodeIcon } from "@phosphor-icons/react/dist/ssr/QrCode";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { IconButton } from "@/components/ui/icon-button";
import { Cover } from "@/components/profile/cover";
import { getInitials, nbHyphen } from "@/components/profile/format";
import { blurProps } from "@/lib/blur";
import { resolveCover } from "@/lib/cover";
import type { CoverStyle, UserProfile } from "@/types";

type Props = {
  profile: UserProfile;
  /** Sobrescreve profile.coverStyle (usado em /lab/capas). */
  coverStyle?: CoverStyle;
  /** Botão de compartilhar: link nativo ou sheet de fallback. Sem ele (e sem `qr`), a capa não tem botões (cartões do Modo Evento). */
  onShare?: () => void;
  /** QR inline (só abaixo de lg): estado, alternância, ref do botão (devolução de foco) e id do bloco controlado. */
  /** Foto acima da dobra (página do perfil): carrega com prioridade. */
  priorityImage?: boolean;
  qr?: {
    open: boolean;
    onToggle: () => void;
    buttonRef: Ref<HTMLButtonElement>;
    panelId: string;
  };
};

/** Topo do perfil: capa em gradiente (160) na largura total do contêiner, foto quadrada de 112 sobre a capa, nome, cargo e empresa na margem de tela. */
export function ProfileTop({
  profile,
  coverStyle,
  onShare,
  qr,
  priorityImage = false,
}: Props) {
  const cover = resolveCover(
    coverStyle ?? profile.coverStyle,
    profile.brandColor,
  );

  return (
    <section aria-label={`Perfil de ${profile.name}`} className="flex flex-col">
      <div className="relative h-40 overflow-hidden bg-surface-tint">
        <Cover cover={cover} />
        {/* botões com fundo surface sólido: legíveis sobre qualquer capa */}
        {(onShare || qr) && (
          <div
            className={`absolute right-5 flex ${qr?.open ? "top-5" : "top-[max(1.25rem,env(safe-area-inset-top))]"} items-center gap-2`}
          >
            {onShare && (
              <IconButton
                label="Compartilhar perfil"
                icon={<ShareNetworkIcon size={24} aria-hidden="true" />}
                onClick={onShare}
              />
            )}
            {qr && (
              <IconButton
                ref={qr?.buttonRef}
                label={qr?.open ? "Fechar QR code" : "Mostrar QR code"}
                className="lg:hidden"
                icon={
                  qr?.open ? (
                    <XIcon size={24} aria-hidden="true" />
                  ) : (
                    <QrCodeIcon size={24} aria-hidden="true" />
                  )
                }
                aria-expanded={qr?.open ?? false}
                aria-controls={qr?.panelId}
                onClick={qr?.onToggle}
              />
            )}
          </div>
        )}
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
