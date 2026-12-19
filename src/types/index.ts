export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export type FeaturedIcon = "file" | "calendar" | "link" | "briefcase" | "chat" | "star" | "download";

/** Módulos de conteúdo: renderizados na ordem do array, depois de "Sobre", cada um só se tiver conteúdo. */
export type ProfileModule =
  | { type: "featured"; title: string; items: { icon: FeaturedIcon; label: string; url: string }[] }
  | { type: "gallery"; title: string; images: { src: string; alt: string }[] }
  | { type: "faq"; title: string; items: { question: string; answer: string }[] }
  | { type: "videos"; title: string; items: { youtubeId: string; title: string }[] }
  | { type: "map"; title: string; address: string; lat: number; lng: number };

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  /** Logo da empresa para fundo claro (barra superior). Sem logo, mostra o nome da empresa. */
  companyLogo?: string;
  /** Cor da empresa (card hero e botão principal). Padrão: --color-brand (#C4F24A). */
  brandColor?: string;
  bio?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  website?: string;
  location?: string;
  socialLinks: SocialLink[];
  modules?: ProfileModule[];
  eventMode?: {
    active: boolean;
    context?: string;
  };
}
