import type { UserProfile } from "@/types";

/** Evento com equipe (Modo Evento). Protótipo: dados mock, sem backend. */
export type TeamEvent = {
  slug: string;
  name: string;
  company: string;
  /** Cor da empresa na prévia de link (sem ela, a padrão). */
  brandColor?: string;
  /** Na ordem do mock; `username` é o valor de `?p=`. */
  team: { username: string; profile: UserProfile }[];
};

const company = "Division";

const person = (id: string, name: string, role: string, phone: string, bio: string, extra: Partial<UserProfile> = {}): UserProfile => ({
  id,
  name,
  role,
  company,
  bio,
  phone,
  email: `${id}@division.com.br`,
  location: "São Paulo, SP",
  socialLinks: [
    { platform: "linkedin", url: `https://www.linkedin.com/in/${id}`, label: "LinkedIn" },
    { platform: "website", url: "https://divisiondev.com.br", label: "Website" },
  ],
  ...extra,
});

export const events: Record<string, TeamEvent> = {
  "expo-x": {
    slug: "expo-x",
    name: "Expo X",
    company,
    team: [
      {
        username: "tiago",
        profile: person("tiago", "Tiago Roglio", "Desenvolvedor e co-fundador", "555195829213", "Co-fundador da Division. Construo produtos digitais do primeiro commit até o ar.", {
          avatar: "/avatars/avatar.jpg",
        }),
      },
      {
        username: "marina",
        profile: person("marina", "Marina Duarte", "Head de Design", "5511988880002", "Lidero o design de produto. Gosto de interfaces que somem e deixam a tarefa aparecer.", { companyLogo: "/mock/logos/dark.png" }),
      },
      {
        username: "rafael",
        profile: person("rafael", "Rafael Lima", "Engenheiro de software", "5511988880003", "Back-end e integrações. Se tem API difícil, passa por mim.", { avatar: "/avatars/leonardo.jpg" }),
      },
      {
        username: "camila",
        profile: person("camila", "Camila Torres", "Customer Success", "5511988880004", "Acompanho cada cliente depois do lançamento, para o produto continuar fazendo sentido."),
      },
      {
        username: "bruno",
        profile: person("bruno", "Bruno Alves", "Comercial", "5511988880005", "Converso com quem quer tirar uma ideia do papel e monto a proposta certa."),
      },
    ],
  },
};
