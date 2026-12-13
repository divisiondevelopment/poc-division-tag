import type { ProfileStyle, UserProfile } from "@/types";

/** ?estilo=cracha|cartao sobrescreve o campo do perfil; padrão "cracha". */
export function resolveStyle(profile: UserProfile, override?: string): ProfileStyle {
  if (override === "cracha" || override === "cartao") return override;
  return profile.style ?? "cracha";
}
