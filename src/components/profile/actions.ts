import type { UserProfile } from "@/types";
import { buildVCard } from "@/components/profile/format";

function download(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** Baixa o contato como vCard (.vcf). */
export function saveContact(profile: UserProfile) {
  download(buildVCard(profile), `${profile.name.replace(/\s+/g, "_")}.vcf`);
}

/** Baixa vários contatos em um único .vcf (um BEGIN:VCARD/END:VCARD por pessoa). */
export function saveContacts(profiles: UserProfile[], filename: string) {
  download(profiles.map(buildVCard).join("\r\n") + "\r\n", filename);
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
