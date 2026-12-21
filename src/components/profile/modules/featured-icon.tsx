import { BrowserIcon } from "@phosphor-icons/react/dist/ssr/Browser";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { ChatCircleIcon } from "@phosphor-icons/react/dist/ssr/ChatCircle";
import { DatabaseIcon } from "@phosphor-icons/react/dist/ssr/Database";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/ssr/DeviceMobile";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import { FileTextIcon } from "@phosphor-icons/react/dist/ssr/FileText";
import { LinkSimpleIcon } from "@phosphor-icons/react/dist/ssr/LinkSimple";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import type { IconWeight } from "@phosphor-icons/react/dist/lib/types";
import type { FeaturedIcon } from "@/types";

const ICONS = {
  file: FileTextIcon,
  calendar: CalendarBlankIcon,
  link: LinkSimpleIcon,
  briefcase: BriefcaseIcon,
  chat: ChatCircleIcon,
  star: StarIcon,
  download: DownloadSimpleIcon,
  browser: BrowserIcon,
  database: DatabaseIcon,
  mobile: DeviceMobileIcon,
} as const;

export function FeaturedIconView({ name, size, weight }: { name: FeaturedIcon; size: number; weight: IconWeight }) {
  const Icon = ICONS[name] ?? LinkSimpleIcon;
  return <Icon size={size} weight={weight} aria-hidden="true" />;
}
