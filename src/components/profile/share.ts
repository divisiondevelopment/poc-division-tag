import type { UserProfile } from "@/types";

/** Copia o link do perfil. Devolve false se o navegador negar o acesso à área de transferência. */
export async function copyLink(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}

/** Compartilhamento nativo; sem suporte, copia o link. Devolve "shared", "copied" ou "none". */
export async function shareProfile(
  profile: Pick<UserProfile, "name" | "role" | "company">,
  url: string,
): Promise<"shared" | "copied" | "none"> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: profile.name,
        text: [profile.role, profile.company].filter(Boolean).join(" · "),
        url,
      });
      return "shared";
    } catch {
      return "none"; // fechado pelo usuário
    }
  }
  return (await copyLink(url)) ? "copied" : "none";
}
