import type { UserProfile } from "@/types";

import { profileUrl } from "@/lib/site";

export { profileUrl };

export function visitorUrl(slug: string) {
  return `${profileUrl}/${slug}?v=1`;
}

/** Empresa da equipe: mesmo nome, logo, cor e site para todos (um só arquivo de logo). */
const division = {
  company: "Division Development",
  companyLogo: "/mock/logos/division.png",
  companyLogoBackground: "brand",
  brandColor: "#174EBC",
  website: "https://divisiondev.com.br",
} satisfies Partial<UserProfile>;
const divisionLink = { platform: "website", url: "https://divisiondev.com.br", label: "Division Development" };

/** Equipe da Division Development: os únicos perfis (e a equipe do Modo Evento, em mock-event.ts). */
export const profiles: Record<string, UserProfile> = {
  bernardo: {
    id: "bernardo-mesquita",
    name: "Bernardo Mesquita",
    role: "Desenvolvedor Full-stack",
    ...division,
    bio: "Crio sites, sistemas e apps do design ao deploy. Sócio da Division Development.",
    avatar: "/avatars/bernardo.jpg",
    email: "beemesquitaa@gmail.com",
    location: "Esteio, RS",
    socialLinks: [
      divisionLink,
      { platform: "instagram", url: "https://instagram.com/exemplo", label: "Instagram", mock: true },
      { platform: "linkedin", url: "https://linkedin.com/in/exemplo", label: "LinkedIn", mock: true },
      { platform: "github", url: "https://github.com/exemplo", label: "GitHub", mock: true },
      { platform: "whatsapp", url: "https://wa.me/5551999999999", label: "WhatsApp", mock: true },
    ],
    modules: [
      {
        type: "featured",
        title: "Destaques",
        items: [
          { icon: "browser", label: "Sites e landing pages", detail: "Do design ao deploy, em Next.js." },
          { icon: "database", label: "Sistemas sob medida", detail: "Painéis e sistemas web com Laravel e PostgreSQL." },
          { icon: "mobile", label: "Apps mobile", detail: "Apps iOS e Android com React Native e Expo." },
        ],
      },
      {
        type: "gallery",
        title: "Galeria",
        images: [1, 2, 3, 4, 5, 6].map((n) => ({
          src: `https://picsum.photos/seed/bippo-galeria-${n}/1200/900`,
          alt: `Imagem de exemplo ${n}`,
          mock: true,
        })),
      },
      {
        type: "videos",
        title: "Vídeos",
        items: [
          { youtubeId: "jNQXAC9IVRw", title: "Apresentação da Division Development", duration: "1:24", mock: true },
          { youtubeId: "aqz-KE-bpKQ", title: "Como trabalhamos, do design ao deploy", duration: "2:08", mock: true },
        ],
      },
      {
        type: "faq",
        title: "Perguntas frequentes",
        items: [
          { question: "Que tipo de projeto vocês fazem?", answer: "Sites, landing pages, sistemas web e apps mobile, do design ao deploy.", mock: true },
          { question: "Vocês atendem fora do Rio Grande do Sul?", answer: "Sim. O atendimento é remoto, com reuniões online em todas as etapas.", mock: true },
          { question: "Quanto tempo leva um projeto?", answer: "Depende do escopo. Uma landing page leva poucas semanas; sistemas e apps são planejados em etapas.", mock: true },
          { question: "Vocês fazem manutenção depois da entrega?", answer: "Sim. Oferecemos suporte e evolução contínua após o lançamento.", mock: true },
          { question: "Como peço um orçamento?", answer: "Envie uma mensagem pelo WhatsApp ou e-mail com uma ideia do que precisa.", mock: true },
        ],
      },
      { type: "map", title: "Localização", address: "Esteio, RS", mock: true },
    ],
  },
  leonardo: {
    id: "leonardo-lopes",
    name: "Leonardo Lopes",
    role: "",
    ...division,
    avatar: "/avatars/leonardo.jpg",
    // mesmo número do Thiago: exemplo até ter o do Leonardo
    phone: "555195829213",
    mockFields: ["phone"],
    socialLinks: [
      divisionLink,
      { platform: "linkedin", url: "https://www.linkedin.com/in/devleonardolopes/", label: "LinkedIn" },
      { platform: "instagram", url: "https://www.instagram.com/divisiondevs", label: "Instagram" },
    ],
  },
  thiago: {
    id: "thiago-roglio",
    name: "Thiago Roglio",
    role: "Desenvolvedor e co-fundador",
    ...division,
    bio: "Co-fundador da Division Development. Construo produtos digitais do primeiro commit até o ar.",
    avatar: "/avatars/thiago.jpg",
    phone: "555195829213",
    socialLinks: [
      divisionLink,
      { platform: "linkedin", url: "https://www.linkedin.com/in/tiago-roglio-825b501b9/", label: "LinkedIn" },
      { platform: "instagram", url: "https://www.instagram.com/divisiondevs", label: "Instagram" },
    ],
    modules: [
      {
        type: "featured",
        title: "Destaques",
        items: [
          { icon: "file", label: "Meu currículo", url: "https://divisiondev.com.br", mock: true },
          { icon: "calendar", label: "Agendar reunião", url: "https://divisiondev.com.br", mock: true },
        ],
      },
      {
        type: "faq",
        title: "Perguntas frequentes",
        items: [
          { question: "Que tipo de projeto vocês fazem?", answer: "Produtos digitais sob medida: sites, aplicativos e sistemas internos, do primeiro commit até o ar.", mock: true },
          { question: "Quanto tempo leva um projeto?", answer: "Depende do escopo. Um MVP costuma levar de 4 a 8 semanas, com entregas quinzenais.", mock: true },
          { question: "Como começamos?", answer: "Uma conversa de 30 minutos para entender o problema; em seguida enviamos uma proposta com prazo e valor.", mock: true },
        ],
      },
    ],
  },
};
