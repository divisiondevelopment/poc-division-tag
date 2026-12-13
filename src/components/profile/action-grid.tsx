"use client";

import type { ReactNode } from "react";
import {
  ArrowsLeftRightIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
  ShareNetworkIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import type { UserProfile } from "@/types";
import { ICON_SIZE, iconButtonClass } from "@/components/profile/styles";

type ShareProfile = Pick<UserProfile, "name" | "role" | "company">;

async function shareProfile(profile: ShareProfile) {
  const url = window.location.href;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: profile.name,
        text: `${profile.role}${profile.company ? ` · ${profile.company}` : ""}`,
        url,
      });
    } catch {
      // dismissed by user — no action needed
    }
  } else {
    await navigator.clipboard.writeText(url).catch(() => {});
  }
}

export function ShareButton({ profile, className = "" }: { profile: ShareProfile; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => shareProfile(profile)}
      aria-label="Compartilhar"
      className={`${iconButtonClass} ${className}`}
    >
      <ShareNetworkIcon size={ICON_SIZE} weight="fill" />
    </button>
  );
}

type Action = { key: string; label: string; icon: ReactNode } & (
  | { href: string; external?: boolean }
  | { onPress: () => void }
);

const ACTION_ICON = { size: 24, weight: "fill" } as const;

const circleClass =
  "flex size-14 items-center justify-center rounded-full bg-surface-opaque text-white transition-[background-color,transform] group-hover:bg-surface-opaque-hover group-active:scale-95";

/**
 * Linha de ações em círculo. Ordem: WhatsApp, Ligar, E-mail, Trocar (+ Maps, se houver local).
 * Só renderiza as que têm dado.
 */
export function ActionRow({
  profile,
  onExchange,
}: {
  profile: Pick<UserProfile, "phone" | "email" | "location">;
  onExchange: () => void;
}) {
  const actions: Action[] = [];
  if (profile.phone) {
    actions.push({
      key: "whatsapp",
      label: "WhatsApp",
      icon: <WhatsappLogoIcon {...ACTION_ICON} />,
      onPress: () => window.open(`https://wa.me/${profile.phone}`, "_blank", "noopener,noreferrer"),
    });
    actions.push({ key: "call", label: "Ligar", icon: <PhoneIcon {...ACTION_ICON} />, href: `tel:+${profile.phone}` });
  }
  if (profile.email) {
    actions.push({
      key: "email",
      label: "E-mail",
      icon: <EnvelopeSimpleIcon {...ACTION_ICON} />,
      href: `mailto:${profile.email}`,
    });
  }
  actions.push({ key: "exchange", label: "Trocar", icon: <ArrowsLeftRightIcon {...ACTION_ICON} />, onPress: onExchange });
  if (profile.location) {
    actions.push({
      key: "maps",
      label: "Maps",
      icon: <MapPinIcon {...ACTION_ICON} />,
      onPress: () =>
        window.open(
          `https://maps.google.com/?q=${encodeURIComponent(profile.location!)}`,
          "_blank",
          "noopener,noreferrer",
        ),
    });
  }

  // 4 ou menos: centralizadas com espaço fixo; 5: distribuídas na largura.
  const layout = actions.length > 4 ? "justify-between" : "justify-center gap-4";

  return (
    <div className={`flex ${layout}`}>
      {actions.map((a) => {
        const body = (
          <>
            <span className={circleClass}>{a.icon}</span>
            <span className="text-caption text-ice-70">{a.label}</span>
          </>
        );
        const itemClass = "group flex w-16 flex-col items-center gap-2 text-center";
        return "href" in a ? (
          <a key={a.key} href={a.href} className={itemClass}>
            {body}
          </a>
        ) : (
          <button key={a.key} type="button" onClick={a.onPress} className={itemClass}>
            {body}
          </button>
        );
      })}
    </div>
  );
}
