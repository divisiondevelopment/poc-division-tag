import { visibleModules } from "@/components/profile/modules/content";
import { plainLinksOf, socialLinksOf } from "@/lib/social";
import type { UserProfile } from "@/types";

/**
 * Ordem única das seções do perfil público (perfil comum e cartões do Modo Evento), com o título de cada uma
 * (a identidade não tem). A ordem do array `profile.modules` não conta, e o `title` dos módulos nos dados é ignorado.
 */
export const PROFILE_SECTIONS = [
  { id: "identity", title: null },
  { id: "about", title: "Sobre" },
  { id: "contact", title: "Contato" },
  { id: "social", title: "Redes sociais" },
  { id: "links", title: "Links" },
  { id: "featured", title: "Destaques" },
  { id: "gallery", title: "Galeria" },
  { id: "videos", title: "Vídeos" },
  { id: "faq", title: "Perguntas frequentes" },
  { id: "map", title: "Localização" },
] as const;
export type ProfileSection = (typeof PROFILE_SECTIONS)[number]["id"];

/** Subconjunto dos cartões do Modo Evento: o resto fica em "Ver perfil completo". */
export const EVENT_CARD_SECTIONS: readonly ProfileSection[] = ["identity", "about", "contact", "social", "links"];

/** Seção sem conteúdo não renderiza (nem o título). */
export function hasSection(profile: UserProfile, section: ProfileSection): boolean {
  switch (section) {
    case "identity":
      return true;
    case "about":
      return !!profile.bio?.trim();
    case "contact":
      return !!(profile.phone || profile.email || profile.location);
    case "social":
      return socialLinksOf(profile.socialLinks).length > 0;
    case "links":
      return plainLinksOf(profile.socialLinks).length > 0;
    default:
      return visibleModules(profile.modules).some((m) => m.type === section);
  }
}

/** Espaço acima de uma seção: 24 depois da identidade, 32 entre as seções (sempre pela anterior que aparece). */
export function sectionGapClass(prev: ProfileSection): string {
  return prev === "identity" ? "mt-6" : "mt-8";
}
