import type { UserProfile } from "@/types";
import { buildVCard, buildVCards, vcardFilename } from "@/lib/vcard";

/**
 * Baixa o .vcf como text/vcard (UTF-8). O link entra no documento antes do clique e o object URL só é revogado depois:
 * revogar na hora quebra o download no Safari do iOS.
 */
function download(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/vcard; charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Baixa o contato como vCard 3.0 ({primeiro-nome}.vcf). `url`: endereço do perfil. */
export function saveContact(profile: UserProfile, url?: string) {
  download(buildVCard(profile, url), vcardFilename(profile.name));
}

/** Baixa vários contatos num único .vcf (um BEGIN/END por pessoa). */
export function saveContacts(people: { profile: UserProfile; url?: string }[], filename: string) {
  download(buildVCards(people), filename);
}
