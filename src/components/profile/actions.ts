import type { UserProfile } from "@/types";
import { buildVCard } from "@/components/profile/format";

/** Baixa o contato como vCard (.vcf). */
export function saveContact(profile: UserProfile) {
  const blob = new Blob([buildVCard(profile)], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, "_")}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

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
