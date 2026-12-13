import { CaretRightIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import type { UserProfile } from "@/types";
import { blockClass } from "@/components/profile/styles";

const ICON = { size: 20, weight: "bold" } as const;

/** 555195829213 → +55 (51) 9582-9213; fora do padrão BR, mostra só "+dígitos". */
export function formatPhone(digits: string): string {
  const m = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(digits);
  return m ? `+55 (${m[1]}) ${m[2]}-${m[3]}` : `+${digits}`;
}

type Row = { key: string; icon: ReactNode; text: string; href: string; external?: boolean };

/** Linhas com o dado real: ícone bold à esquerda, seta à direita; toca e abre tel:/mailto:/maps. */
export function ContactList({ profile }: { profile: Pick<UserProfile, "phone" | "email" | "location"> }) {
  const rows: Row[] = [];
  if (profile.phone)
    rows.push({ key: "phone", icon: <PhoneIcon {...ICON} />, text: formatPhone(profile.phone), href: `tel:+${profile.phone}` });
  if (profile.email)
    rows.push({ key: "email", icon: <EnvelopeSimpleIcon {...ICON} />, text: profile.email, href: `mailto:${profile.email}` });
  if (profile.location)
    rows.push({
      key: "maps",
      icon: <MapPinIcon {...ICON} />,
      text: profile.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`,
      external: true,
    });
  if (!rows.length) return null;

  return (
    <ul className={`${blockClass} divide-y divide-line-soft overflow-hidden`}>
      {rows.map((row) => (
        <li key={row.key}>
          <a
            href={row.href}
            {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-15 items-center gap-3 px-4 text-body font-medium text-ice transition-colors hover:bg-surface-opaque-hover"
          >
            <span className="shrink-0 text-white">{row.icon}</span>
            <span className="min-w-0 flex-1 truncate">{row.text}</span>
            <CaretRightIcon size={16} weight="bold" aria-hidden="true" className="shrink-0 text-ice-50" />
          </a>
        </li>
      ))}
    </ul>
  );
}
