import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SocialLink } from "@/types";
import { ICON } from "@/components/profile/styles";
import { GitHubIcon, GlobeIcon, InstagramIcon, LinkedInIcon } from "@/components/profile/icons";

const PLATFORM_ICONS: Record<string, ReactNode> = {
  linkedin: <LinkedInIcon />,
  instagram: <InstagramIcon />,
  github: <GitHubIcon />,
  website: <GlobeIcon />,
};

export const linkRowClass =
  "flex h-14 w-full items-center gap-3 px-4 text-left text-body font-medium text-ice transition-colors hover:bg-glass-strong";

export function LinkRowContent({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <>
      <span className="text-ice">{icon}</span>
      <span className="flex-1">{label}</span>
      <ArrowUpRight {...ICON} className="text-ice-50" aria-hidden="true" />
    </>
  );
}

// `leading` permite ao card acrescentar linhas (ex.: "Visitar site") antes dos links.
export function SocialLinks({ links, leading }: { links: SocialLink[]; leading?: ReactNode }) {
  if (!links.length && !leading) return null;

  return (
    <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-control border border-line">
      {leading}
      {links.map((link) => {
        const icon = PLATFORM_ICONS[link.platform.toLowerCase()] ?? <GlobeIcon />;
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label ?? link.platform}
              className={linkRowClass}
            >
              <LinkRowContent icon={icon} label={link.label ?? link.platform} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
