import type { ReactNode } from "react";
import { GithubLogoIcon, GlobeIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";
import type { SocialLink } from "@/types";
import { blockClass } from "@/components/profile/shared/styles";

// Marcas na lista: traço "bold" 18px dentro do círculo de 36px (as ações em círculo seguem "fill").
const ICON = { size: 18, weight: "bold" } as const;

const PLATFORM_ICONS: Record<string, ReactNode> = {
  linkedin: <LinkedinLogoIcon {...ICON} />,
  instagram: <InstagramLogoIcon {...ICON} />,
  github: <GithubLogoIcon {...ICON} />,
  website: <GlobeIcon {...ICON} />,
};

/** Lista agrupada num bloco opaco: linhas de 60px, separadores só entre itens, sem seta. */
export function SocialLinks({ links }: { links: SocialLink[] }) {
  if (!links.length) return null;

  return (
    <ul className={`${blockClass} divide-y divide-line-soft overflow-hidden`}>
      {links.map((link) => {
        const icon = PLATFORM_ICONS[link.platform.toLowerCase()] ?? <GlobeIcon {...ICON} />;
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-15 items-center gap-3 px-4 text-body font-medium text-ice transition-colors hover:bg-surface-opaque-hover"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                {icon}
              </span>
              {link.label ?? link.platform}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
