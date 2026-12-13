export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export type ProfileStyle = "cracha" | "cartao";

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  companyLogo?: string; // versão clara (fundos escuros)
  companyLogoDark?: string; // versão escura (fundos claros)
  style?: ProfileStyle; // padrão: "cracha"
  coverImage?: string; // capa do estilo "cartao"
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
