import type { SocialLink } from "@/types";

/** Redes sociais reconhecidas (viram a fileira de ícones); qualquer outra URL é "link comum". */
export const SOCIAL_NETWORKS = [
  { id: "linkedin", label: "LinkedIn", domains: ["linkedin.com"] },
  { id: "instagram", label: "Instagram", domains: ["instagram.com"] },
  { id: "github", label: "GitHub", domains: ["github.com"] },
  { id: "x", label: "X", domains: ["x.com", "twitter.com"] },
  { id: "youtube", label: "YouTube", domains: ["youtube.com", "youtu.be"] },
  { id: "tiktok", label: "TikTok", domains: ["tiktok.com"] },
  { id: "facebook", label: "Facebook", domains: ["facebook.com", "fb.com"] },
  { id: "behance", label: "Behance", domains: ["behance.net"] },
  { id: "dribbble", label: "Dribbble", domains: ["dribbble.com"] },
  { id: "whatsapp", label: "WhatsApp", domains: ["wa.me", "whatsapp.com"] },
] as const;

export type SocialNetwork = (typeof SOCIAL_NETWORKS)[number];

const ALIASES: Record<string, SocialNetwork["id"]> = { twitter: "x" };

/**
 * Classificação única: a rede social do link, ou null se for um link comum (site, portfólio, agenda…).
 * Vale o campo `platform` (ex.: "linkedin", "twitter"); sem ele, o domínio da URL.
 */
export function socialNetwork(link: SocialLink): SocialNetwork | null {
  const platform = ALIASES[link.platform.toLowerCase()] ?? link.platform.toLowerCase();
  const byPlatform = SOCIAL_NETWORKS.find((n) => n.id === platform);
  if (byPlatform) return byPlatform;
  try {
    const host = new URL(link.url).hostname.replace(/^www\./, "").toLowerCase();
    return SOCIAL_NETWORKS.find((n) => n.domains.some((d) => host === d || host.endsWith(`.${d}`))) ?? null;
  } catch {
    return null;
  }
}

export const socialLinksOf = (links: SocialLink[]) => links.filter((l) => socialNetwork(l));
export const plainLinksOf = (links: SocialLink[]) => links.filter((l) => !socialNetwork(l));
