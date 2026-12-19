import {
  BriefcaseIcon,
  CalendarBlankIcon,
  ChatCircleIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  LinkSimpleIcon,
  StarIcon,
  type IconWeight,
} from "@phosphor-icons/react";
import type { FeaturedIcon } from "@/types";

const ICONS = {
  file: FileTextIcon,
  calendar: CalendarBlankIcon,
  link: LinkSimpleIcon,
  briefcase: BriefcaseIcon,
  chat: ChatCircleIcon,
  star: StarIcon,
  download: DownloadSimpleIcon,
} as const;

export function FeaturedIconView({ name, size, weight }: { name: FeaturedIcon; size: number; weight: IconWeight }) {
  const Icon = ICONS[name] ?? LinkSimpleIcon;
  return <Icon size={size} weight={weight} aria-hidden="true" />;
}
