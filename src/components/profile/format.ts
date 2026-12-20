import type { UserProfile } from "@/types";

/** Hífen não separável (U+2011) entre letras: "co-fundador" nunca quebra no hífen. Só na renderização. */
export const nbHyphen = (s: string) => s.replace(/(\p{L})-(?=\p{L})/gu, "$1\u2011");

/** 555195829213 → +55 (51) 9582-9213; fora do padrão BR, mostra só "+dígitos". */
export function formatPhone(digits: string): string {
  const m = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(digits);
  return m ? `+55 (${m[1]}) ${m[2]}-${m[3]}` : `+${digits}`;
}

/** https://divisiondev.com.br/ → divisiondev.com.br */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function whatsappUrl(digits: string) {
  return `https://wa.me/${digits}`;
}

export function mapsUrl(location: string) {
  return `https://maps.google.com/?q=${encodeURIComponent(location)}`;
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function buildVCard(
  profile: Pick<UserProfile, "name" | "role" | "company" | "email" | "phone" | "website">,
): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    profile.company ? `ORG:${profile.company}` : null,
    profile.role ? `TITLE:${profile.role}` : null,
    profile.email ? `EMAIL:${profile.email}` : null,
    profile.phone ? `TEL:+${profile.phone}` : null,
    profile.website ? `URL:${profile.website}` : null,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");
}

/** Primeiro nome ("Bernardo Mesquita" -> "Bernardo"). */
export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;
