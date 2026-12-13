import type { UserProfile } from "@/types";

export const profileUrl = "https://poc-division-tag.vercel.app";

export function visitorUrl(slug: string) {
  return `${profileUrl}/${slug}?v=1`;
}

export const profiles: Record<string, UserProfile> = {
  tiago: {
    id: "tiago-roglio",
    name: "Tiago Roglio",
    role: "Desenvolvedor e co-fundador",
    company: "Division Development",
    companyLogo: "/mock/division-development.svg",
    companyLogoDark: "/mock/division-development-dark.svg",
    style: "cracha",
    bio: "Co-fundador da Division Development. Construo produtos digitais do primeiro commit até o ar.",
    avatar: "/avatars/avatar.jpg",
    phone: "555195829213",
    website: "https://divisiondev.com.br",
    socialLinks: [
      { platform: "linkedin", url: "https://www.linkedin.com/in/tiago-roglio-825b501b9/", label: "LinkedIn" },
      { platform: "instagram", url: "https://www.instagram.com/divisiondevs", label: "Instagram" },
      { platform: "website", url: "https://divisiondev.com.br", label: "Website" },
    ],
    eventMode: { active: true },
  },
  bernardo: {
    id: "bernardo-mesquita",
    name: "Bernardo Mesquita",
    role: "Product Designer",
    company: "Division Tag",
    bio: "Construindo produtos que as pessoas realmente amam usar.",
    avatar: "/avatars/bernardo.jpg",
    style: "cartao",
    coverImage: "/mock/cover-escritorio.svg",
    email: "beemesquitaa@gmail.com",
    phone: "5511999887766",
    website: "https://divisiontag.com",
    location: "São Paulo, SP",
    socialLinks: [
      { platform: "linkedin", url: "https://linkedin.com/in/bernardomesquita", label: "LinkedIn" },
      { platform: "instagram", url: "https://instagram.com/bernardomesquita", label: "Instagram" },
      { platform: "github", url: "https://github.com/BeeMesquitaa", label: "GitHub" },
      { platform: "website", url: "https://divisiontag.com", label: "Website" },
    ],
    eventMode: {
      active: true,
      context: "Tech Summit SP 2026 · Estande B7 · Mesa de mentoria em produto",
    },
  },
  leonardo: {
    id: "leonardo",
    name: "Leonardo",
    role: "",
    company: "Division Development",
    avatar: "/avatars/leonardo.jpg",
    style: "cartao", // sem capa: testa o fallback em gradiente
    phone: "555195829213",
    website: "https://divisiondev.com.br",
    socialLinks: [
      { platform: "linkedin", url: "https://www.linkedin.com/in/devleonardolopes/", label: "LinkedIn" },
      { platform: "instagram", url: "https://www.instagram.com/divisiondevs", label: "Instagram" },
      { platform: "website", url: "https://divisiondev.com.br", label: "Website" },
    ],
  },
};
