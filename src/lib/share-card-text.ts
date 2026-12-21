// Texto do card de compartilhar já quebrado e encurtado no servidor (com os TTF do PNG): a prévia do sheet e o PNG
// recebem as mesmas linhas e o mesmo tamanho, e cada linha é desenhada sem quebra (NBSP no PNG, nowrap na prévia).
import { SHARE_CARD } from "@/lib/share-card";
import { ellipsize, textWidth, wrapLines } from "@/lib/text-measure";
import type { UserProfile } from "@/types";

export type ShareCardText = {
  /** Nome: tamanho e altura de linha em px da base (360) e as linhas (1 ou 2). */
  name: { size: number; lineHeight: number; lines: string[] };
  role?: string;
  company: string;
};

/** Largura útil do texto (card menos o padding de 20 dos dois lados), com folga para o kerning que a medição ignora. */
const MAX = SHARE_CARD.width - 2 * 20 - 4;

/**
 * Nome: Título (28/32) em uma linha; se não couber, 24/28 em uma linha; senão duas linhas em 18/22 (44 de altura, o
 * espaço que sobra no card 1:1), com reticências no fim da segunda se ainda faltar. Cargo e empresa: Secundário
 * (14/20), uma linha cada, com reticências.
 */
export function shareCardText(profile: Pick<UserProfile, "name" | "role" | "company">): ShareCardText {
  const name = profile.name.trim();
  const single = [
    { size: 28, lineHeight: 32 },
    { size: 24, lineHeight: 28 },
  ].find((s) => textWidth(name, s.size, 600) <= MAX);
  return {
    name: single
      ? { ...single, lines: [name] }
      : { size: 18, lineHeight: 22, lines: wrapLines(name, 18, 600, MAX, 2) },
    role: profile.role ? ellipsize(profile.role, 14, 400, MAX) : undefined,
    company: ellipsize(profile.company, 14, 400, MAX),
  };
}
