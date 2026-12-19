export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  /** Logo da empresa para fundo claro (barra superior). Sem logo, mostra o nome da empresa. */
  companyLogo?: string;
  /** Cor da empresa (card hero e botão principal). Padrão: --color-brand (#174EBC). */
  brandColor?: string;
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
