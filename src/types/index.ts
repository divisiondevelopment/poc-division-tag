export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
  /** Dado de exemplo, a trocar por dado real. */
  mock?: boolean;
}

export type FeaturedIcon =
  | "file" | "calendar" | "link" | "briefcase" | "chat" | "star" | "download"
  | "browser" | "database" | "mobile";

/** Módulos de conteúdo: renderizados na ordem do array, depois de "Sobre", cada um só se tiver conteúdo. */
/** `mock: true`: dado de exemplo, a trocar por dado real. */
export type ProfileModule =
  | { type: "featured"; title: string; items: { icon: FeaturedIcon; label: string; detail?: string; url?: string; mock?: boolean }[] }
  | { type: "gallery"; title: string; images: { src: string; alt: string; mock?: boolean }[] }
  | { type: "faq"; title: string; items: { question: string; answer: string; mock?: boolean }[] }
  | {
      type: "videos";
      title: string;
      /** Com `youtubeId`: lite embed. Sem ele: prévia local (`thumb`) que só abre o sheet "Prévia de vídeo". */
      items: { youtubeId?: string; title: string; thumb?: string; duration?: string; mock?: boolean }[];
    }
  | { type: "map"; title: string; address: string; lat?: number; lng?: number; mock?: boolean };

/** Capa do perfil, sempre mesh gradient: da cor da marca ou de um preset (src/lib/cover-presets.ts). */
export type CoverStyle = "brand-mesh" | { preset: string };

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  /** Logo da empresa: bloco na capa, à direita (também no centro do QR). Sem logo, o bloco não renderiza. */
  companyLogo?: string;
  /** Fundo da placa do logo na capa. Padrão "brand" (cor da empresa). "light" (bg, branco) para logos escuros em marcas escuras. */
  companyLogoBackground?: "brand" | "light";
  /** Cor da empresa (mesh da capa e botão principal). Padrão: --color-brand (#C4F24A). */
  brandColor?: string;
  /** Ausente (ou preset inexistente): brand-mesh. */
  coverStyle?: CoverStyle;
  bio?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  website?: string;
  location?: string;
  socialLinks: SocialLink[];
  modules?: ProfileModule[];
  /** Campos com dado de exemplo (a trocar por dado real), quando o valor não comporta `mock: true`. */
  mockFields?: (keyof UserProfile)[];
  eventMode?: {
    active: boolean;
    context?: string;
  };
}
