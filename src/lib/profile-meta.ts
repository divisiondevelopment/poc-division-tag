import type { UserProfile } from "@/types";

/** Descrição da prévia: as 2 primeiras linhas do Sobre, em até 160 caracteres. */
export function aboutDescription(bio?: string): string | undefined {
  const text = (bio ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(" ");
  if (!text) return undefined;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

/** "{Nome} · {Cargo}" (sem cargo, a empresa; sem os dois, só o nome). */
export const profileTitle = (p: Pick<UserProfile, "name" | "role" | "company">) =>
  [p.name, p.role || p.company].filter(Boolean).join(" · ");
