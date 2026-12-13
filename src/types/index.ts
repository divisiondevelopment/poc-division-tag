export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export type ProfileStyle = "cracha" | "cartao";

/** Enquadramento da foto do cartão: ponto focal em % e zoom (1 = sem zoom). */
export interface PhotoFocus {
  x: number;
  y: number;
  zoom: number;
}

export type FeaturedIcon = "file" | "calendar" | "link" | "briefcase" | "chat" | "star" | "download";

/** Módulos de conteúdo: renderizados na ordem do array, cada um só se tiver conteúdo. */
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
  companyLogo?: string; // versão clara (fundos escuros)
  companyLogoDark?: string; // versão escura (fundos claros)
  style?: ProfileStyle; // padrão: "cracha"
  coverImage?: string; // capa do estilo "cartao"
  photoFocus?: PhotoFocus; // enquadramento da foto do cartão; padrão { x: 50, y: 20, zoom: 1 }
  modules?: ProfileModule[];
  bio?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  website?: string;
  location?: string;
  socialLinks: SocialLink[];
  eventMode?: {
    active: boolean;
    context?: string;
  };
}
