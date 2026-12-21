// vCard 3.0 (RFC 2426) do perfil: usado por "Salvar contato", "Salvar {nome}" do Modo Evento e o .vcf da equipe.
// O iOS monta o nome do contato a partir de N (sem N, o contato fica sem nome e aparece o telefone): N é obrigatório.
import type { UserProfile } from "@/types";

export type VCardProfile = Pick<UserProfile, "name" | "role" | "company" | "email" | "phone" | "website">;

/** Escape de valor de texto: barra invertida, vírgula, ponto e vírgula e quebra de linha. */
export const escapeVCard = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\r\n|\r|\n/g, "\\n");

/** Dobra linhas acima de 75 octetos (UTF-8) com CRLF + espaço, sem partir um caractere no meio. */
export function foldLine(line: string): string {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    // a primeira linha tem 75 octetos; as seguintes, 74 + o espaço inicial
    if (bytes + size > 75) {
      parts.push(current);
      current = ch;
      bytes = 1 + size;
    } else {
      current += ch;
      bytes += size;
    }
  }
  parts.push(current);
  return parts.join("\r\n ");
}

/** Partículas de nomes em português que, logo antes do sobrenome, fazem parte dele. */
const PARTICLES = new Set(["da", "de", "do", "das", "dos"]);

/**
 * Nome estruturado (N). Sobrenome = última palavra, mais o que vem logo antes dela:
 * - partículas (da, de, do, das, dos): "José Antônio da Silva" → nome "José Antônio", sobrenome "da Silva";
 * - "e" puxa também a palavra anterior (e as partículas antes dela): "Ana Maria Costa e Silva" → "Costa e Silva".
 * Nome de uma palavra só vai em {nome}. O nome fica com pelo menos a primeira palavra; só fica vazio quando o nome
 * inteiro é um sobrenome composto com "e" ("Silva e Souza" → N:Silva e Souza;;;;).
 */
export function splitName(full: string): { given: string; family: string } {
  const words = full.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return { given: words[0] ?? "", family: "" };
  let start = words.length - 1;
  for (;;) {
    const prev = words[start - 1]?.toLowerCase();
    if (prev === "e" && start >= 2) start -= 2;
    else if (prev && PARTICLES.has(prev) && start > 1) start--;
    else break;
  }
  return { given: words.slice(0, start).join(" "), family: words.slice(start).join(" ") };
}

/** Telefone em E.164 (+ e só dígitos); sem dígitos, null. */
export const toE164 = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits ? `+${digits}` : null;
};

/** Um contato (BEGIN/END) com N e FN. `url`: endereço do perfil (sem ele, o site, se houver). */
export function buildVCard(profile: VCardProfile, url?: string): string {
  const { given, family } = splitName(profile.name);
  const tel = profile.phone ? toE164(profile.phone) : null;
  const link = url ?? profile.website;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(family)};${escapeVCard(given)};;;`,
    `FN:${escapeVCard(profile.name.trim())}`,
    profile.company ? `ORG:${escapeVCard(profile.company)}` : null,
    profile.role ? `TITLE:${escapeVCard(profile.role)}` : null,
    tel ? `TEL;TYPE=CELL:${tel}` : null,
    profile.email ? `EMAIL;TYPE=INTERNET:${escapeVCard(profile.email)}` : null,
    link ? `URL:${link}` : null,
    "END:VCARD",
  ].filter((l): l is string => l !== null);
  return lines.map(foldLine).join("\r\n") + "\r\n";
}

/** Vários contatos num só .vcf: um bloco BEGIN/END por pessoa. */
export const buildVCards = (people: { profile: VCardProfile; url?: string }[]) =>
  people.map((p) => buildVCard(p.profile, p.url)).join("");

/** Nome do arquivo: {primeiro-nome}.vcf, em minúsculas e sem acento. */
export function vcardFilename(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "contato";
  const slug = first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  return `${slug || "contato"}.vcf`;
}
