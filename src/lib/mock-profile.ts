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
    modules: [
      {
        type: "featured",
        title: "Destaques",
        items: [
          { icon: "file", label: "Meu currículo", url: "https://divisiondev.com.br" },
          { icon: "calendar", label: "Agendar reunião", url: "https://divisiondev.com.br" },
        ],
      },
      {
        type: "faq",
        title: "Perguntas frequentes",
        items: [
          { question: "Que tipo de projeto vocês fazem?", answer: "Produtos digitais sob medida: sites, aplicativos e sistemas internos, do primeiro commit até o ar." },
          { question: "Quanto tempo leva um projeto?", answer: "Depende do escopo. Um MVP costuma levar de 4 a 8 semanas, com entregas quinzenais." },
          { question: "Como começamos?", answer: "Uma conversa de 30 minutos para entender o problema; em seguida enviamos uma proposta com prazo e valor." },
        ],
      },
      {
        type: "videos",
        title: "Vídeos",
        items: [
          { youtubeId: "jNQXAC9IVRw", title: "Primeiro vídeo do YouTube (demonstração)" },
          { youtubeId: "aqz-KE-bpKQ", title: "Big Buck Bunny (demonstração)" },
        ],
      },
    ],
  },
  bernardo: {
    id: "bernardo-mesquita",
    name: "Bernardo Mesquita",
    role: "Product Designer",
    company: "Division Tag",
    bio: "Construindo produtos que as pessoas realmente amam usar.",
    avatar: "/avatars/bernardo.jpg",
    style: "cartao",
    coverImage: "/mock/cover-escritorio.jpg",
    photoFocus: { x: 52, y: 26, zoom: 1.6 },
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
    modules: [
      {
        type: "featured",
        title: "Destaques",
        items: [
          { icon: "file", label: "Meu portfólio", url: "https://divisiontag.com" },
          { icon: "calendar", label: "Agendar reunião", url: "https://divisiontag.com" },
        ],
      },
      {
        type: "gallery",
        title: "Galeria",
        images: [
          { src: "/mock/gallery-1.jpg", alt: "Fachada de vidro ao entardecer" },
          { src: "/mock/gallery-2.jpg", alt: "Escada em espiral" },
          { src: "/mock/gallery-3.jpg", alt: "Corredor com luz natural" },
          { src: "/mock/gallery-4.jpg", alt: "Detalhe de concreto aparente" },
        ],
      },
      {
        type: "faq",
        title: "Perguntas frequentes",
        items: [
          { question: "Você atende projetos fora de São Paulo?", answer: "Sim. A maior parte do trabalho é remota, com reuniões por vídeo e entregas no Figma." },
          { question: "Faz design de produto do zero?", answer: "Sim: pesquisa, fluxos, protótipo e design system, até o handoff para o time de desenvolvimento." },
        ],
      },
      {
        type: "videos",
        title: "Vídeos",
        items: [
          { youtubeId: "jNQXAC9IVRw", title: "Primeiro vídeo do YouTube (demonstração)" },
          { youtubeId: "aqz-KE-bpKQ", title: "Big Buck Bunny (demonstração)" },
        ],
      },
      { type: "map", title: "Onde estou", address: "Av. Paulista, 1000 · São Paulo, SP", lat: -23.5614, lng: -46.6559 },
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
