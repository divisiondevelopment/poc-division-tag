"use client";

import { MapPin, MessageCircle, Share2 } from "lucide-react";
import type { UserProfile } from "@/types";
import { ICON, iconButtonClass } from "@/components/profile/styles";

type ShareProfile = Pick<UserProfile, "name" | "role" | "company">;
type ActionGridProps = { profile: Pick<UserProfile, "phone" | "location"> };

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

export function ShareButton({ profile }: { profile: ShareProfile }) {
  return (
    <button
      type="button"
      onClick={() => shareProfile(profile)}
      aria-label="Compartilhar"
      className={iconButtonClass}
    >
      <Share2 {...ICON} />
    </button>
  );
}

interface ActionItem {
  icon: React.ReactNode;
  label: string;
  onPress: (() => void) | null;
}

export function ActionGrid({ profile }: ActionGridProps) {
  const actions: ActionItem[] = [
    {
      icon: <MessageCircle {...ICON} />,
      label: "WhatsApp",
      onPress: profile.phone
        ? () => window.open(`https://wa.me/${profile.phone}`, "_blank", "noopener,noreferrer")
        : null,
    },
    ...(profile.location
      ? [{
          icon: <MapPin {...ICON} />,
          label: "Maps",
          onPress: () =>
            window.open(
              `https://maps.google.com/?q=${encodeURIComponent(profile.location!)}`,
              "_blank",
              "noopener,noreferrer"
            ),
        } as ActionItem]
      : []),
  ];

  return (
    <div className="flex justify-center gap-4">
      {actions.map(({ icon, label, onPress }) => {
        const disabled = onPress === null;
        return (
          <button
            key={label}
            type="button"
            onClick={onPress ?? undefined}
            disabled={disabled}
            className={`group flex flex-col items-center gap-2 ${
              disabled ? "cursor-default opacity-40" : "cursor-pointer"
            }`}
          >
            <span
              className={`flex size-14 items-center justify-center rounded-control border border-line bg-glass text-ice transition-colors ${
                disabled ? "" : "group-hover:border-line-hover group-hover:bg-glass-strong"
              }`}
            >
              {icon}
            </span>
            <span className="text-caption text-ice-70">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
