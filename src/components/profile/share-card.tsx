"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Cover } from "@/components/profile/cover";
import { displayUrl } from "@/components/profile/format";
import { CompanyLogoPlate, ProfileAvatar } from "@/components/profile/profile-media";
import { resolveCover } from "@/lib/cover";
import { PRODUCT_NAME } from "@/lib/product";
import { SHARE_CARD, wavePath } from "@/lib/share-card";
import type { ShareCardText } from "@/lib/share-card-text";
import type { UserProfile } from "@/types";

const vars = {
  "--avatar-size": `${SHARE_CARD.avatar}px`,
  "--logo-h": `${SHARE_CARD.logoH}px`,
  "--logo-w": `${SHARE_CARD.logoW}px`,
} as CSSProperties;

/** Linha já quebrada no servidor: sem quebra e sem letter-spacing, como no PNG. */
const line = { whiteSpace: "nowrap", letterSpacing: 0 } as const;

/**
 * Prévia do card de compartilhar: miniatura do topo do perfil (capa, foto e placa do logo do perfil), nome, cargo e
 * empresa, divisor ondulado e rodapé com o endereço. A mesma composição do PNG de /api/share-card/[username] (1:1):
 * desenhada em 360x360 e reduzida à largura disponível; o texto chega quebrado do servidor (`shareCardText`).
 */
export function ShareCard({ profile, shareUrl, text }: { profile: UserProfile; shareUrl: string; text: ShareCardText }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / SHARE_CARD.width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[360px]">
      <figure
        aria-label={`Prévia do card de ${profile.name}`}
        style={{ ...vars, width: SHARE_CARD.width, height: SHARE_CARD.height, transform: `scale(${scale})`, transformOrigin: "0 0" }}
        className="card-tactile absolute left-0 top-0 flex flex-col overflow-hidden rounded-card bg-bg"
      >
        <div className="relative h-40 shrink-0 overflow-hidden bg-brand-tint">
          <Cover cover={resolveCover(profile.coverStyle, profile.brandColor)} />
        </div>
        <div className="relative flex flex-col px-5">
          <ProfileAvatar profile={profile} sizes={`${SHARE_CARD.avatar}px`} style={{ marginTop: "calc(var(--avatar-size) / -2)" }} />
          <CompanyLogoPlate profile={profile} className="absolute right-5 top-[calc(var(--logo-h)/-2)] px-3 py-2" />
          <p className="mt-3 font-semibold text-primary" style={{ fontSize: text.name.size, lineHeight: `${text.name.lineHeight}px` }}>
            {text.name.lines.map((l) => (
              <span key={l} className="block" style={line}>
                {l}
              </span>
            ))}
          </p>
          <div className="mt-1 flex flex-col text-secondary text-text-2">
            {text.role && <p style={line}>{text.role}</p>}
            <p style={line}>{text.company}</p>
          </div>
        </div>
        <div className="flex-1" />
        <svg aria-hidden="true" viewBox={`0 0 ${SHARE_CARD.width} 12`} className="block h-3 w-full shrink-0 text-border">
          <path d={wavePath(SHARE_CARD.width)} fill="none" stroke="currentColor" strokeWidth={1} />
        </svg>
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 px-5 text-secondary text-text-2">
          <span className="min-w-0 truncate">{displayUrl(shareUrl)}</span>
          <span className="shrink-0 font-semibold">{PRODUCT_NAME}</span>
        </div>
      </figure>
    </div>
  );
}
