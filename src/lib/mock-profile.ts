import type { UserProfile } from "@/types";

export const profileUrl = "https://poc-division-tag.vercel.app";
export const visitorProfileUrl = `${profileUrl}/?v=1`;

export const mockProfile: UserProfile = {
  id: "tiago-roglio",
  name: "Tiago Roglio",
  role: "Desenvolvedor e co-fundador",
  company: "Division Development",
  bio: "Co-fundador da Division Development. Construo produtos digitais do primeiro commit até o ar.",
  avatar: "/avatars/avatar.jpg",
  phone: "5551985642400",
  location: "Esteio, RS",
  // PENDENTE: email, website, LinkedIn, Instagram, GitHub.
  // Sem valor, o card não renderiza o link.
  socialLinks: [],
  eventMode: {
    active: true,
    // PENDENTE: context (texto do evento da noite)
  },
};
