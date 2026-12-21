import { profiles } from "@/lib/mock-profile";
import type { UserProfile } from "@/types";

/** Evento com equipe (Modo Evento). Protótipo: dados mock, sem backend. */
export type TeamEvent = {
  slug: string;
  name: string;
  company: string;
  /** Cor da empresa na prévia de link (sem ela, a padrão). */
  brandColor?: string;
  /** Na ordem do mock; `username` é o valor de `?p=` e o slug do perfil completo. */
  team: { username: string; profile: UserProfile }[];
  /** Nome do evento de exemplo (a trocar por um evento real). */
  mock?: boolean;
};

/** Equipe da Division Development: os mesmos perfis de /bernardo, /leonardo e /thiago. */
const TEAM = ["bernardo", "leonardo", "thiago"] as const;

export const events: Record<string, TeamEvent> = {
  "expo-x": {
    slug: "expo-x",
    name: "Expo X",
    company: "Division Development",
    brandColor: profiles.bernardo.brandColor,
    team: TEAM.map((username) => ({ username, profile: profiles[username] })),
    mock: true,
  },
};
