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
