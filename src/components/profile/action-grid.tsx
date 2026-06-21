"use client";

import { Phone, Mail, MapPin, Share2 } from "lucide-react";
import type { UserProfile } from "@/types";

interface ActionGridProps {
  profile: Pick<UserProfile, "name" | "role" | "company" | "phone" | "email" | "website" | "location">;
  onOpenQr: () => void;
}

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function QrCodeIcon({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="3" height="3" />
      <line x1="18" y1="14" x2="21" y2="14" />
      <line x1="18" y1="17" x2="21" y2="17" />
      <line x1="18" y1="20" x2="21" y2="20" />
    </svg>
  );
}

interface ActionItem {
  icon: React.ReactNode;
  label: string;
  onPress: (() => void) | null;
}

export function ActionGrid({ profile, onOpenQr }: ActionGridProps) {
  async function handleShare() {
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

  const actions: ActionItem[] = [
    {
      icon: <WhatsAppIcon size={28} />,
      label: "WhatsApp",
      onPress: profile.phone
        ? () => window.open(`https://wa.me/${profile.phone}`, "_blank", "noopener,noreferrer")
        : null,
    },
    {
      icon: <Phone size={28} />,
      label: "Ligar",
      onPress: profile.phone ? () => window.open(`tel:+${profile.phone}`) : null,
    },
    {
      icon: <Mail size={28} />,
      label: "Email",
      onPress: profile.email ? () => window.open(`mailto:${profile.email}`) : null,
    },
    {
      icon: <MapPin size={28} />,
      label: "Maps",
      onPress: profile.location
        ? () =>
            window.open(
              `https://maps.google.com/?q=${encodeURIComponent(profile.location!)}`,
              "_blank",
              "noopener,noreferrer"
            )
        : null,
    },
    {
      icon: <Share2 size={28} />,
      label: "Compartilhar",
      onPress: handleShare,
    },
    {
      icon: <QrCodeIcon size={28} />,
      label: "Meu QR Code",
      onPress: onOpenQr,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-y-4">
      {actions.map(({ icon, label, onPress }) => {
        const disabled = onPress === null;
        return (
          <button
            key={label}
            onClick={onPress ?? undefined}
            disabled={disabled}
            className={`flex flex-col items-center gap-1.5 py-4 px-1 rounded-xl transition-colors ${
              disabled
                ? "opacity-30 cursor-default"
                : "hover:bg-[#F4F7FB] active:bg-[#EEF2FB] cursor-pointer"
            }`}
          >
            <span className="text-[#174EBC]">{icon}</span>
            <span className="text-[11px] font-medium text-[#7A90B0] text-center leading-tight">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
