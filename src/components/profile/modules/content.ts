import type { FeaturedIcon, ProfileModule } from "@/types";

/** Só entram os módulos que têm conteúdo, na ordem do array. */
export function hasContent(m: ProfileModule): boolean {
  switch (m.type) {
    case "featured":
      return m.items.length > 0;
    case "gallery":
      return m.images.length > 0;
    case "faq":
    case "videos":
      return m.items.length > 0;
    case "map":
      return m.address.trim().length > 0;
  }
}

export const visibleModules = (modules?: ProfileModule[]) => (modules ?? []).filter(hasContent);

export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
/** nocookie + autoplay: o iframe só existe depois do toque */
export const youtubeEmbed = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`;

/** Busca do Google Maps pelas coordenadas, ou pelo endereço quando não há. */
export const mapsModuleUrl = (m: { address: string; lat?: number; lng?: number }) =>
  `https://www.google.com/maps/search/?api=1&query=${
    m.lat != null && m.lng != null ? `${m.lat},${m.lng}` : encodeURIComponent(m.address)
  }`;

/** Mapa embutido do Google Maps pela busca do endereço (sem API key). */
export const mapsEmbedUrl = (address: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

export const isExternal = (url: string) => /^https?:\/\//.test(url);

export type { FeaturedIcon };
