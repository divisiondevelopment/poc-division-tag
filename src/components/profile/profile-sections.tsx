import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { BehanceLogoIcon } from "@phosphor-icons/react/dist/ssr/BehanceLogo";
import { DribbbleLogoIcon } from "@phosphor-icons/react/dist/ssr/DribbbleLogo";
import { FacebookLogoIcon } from "@phosphor-icons/react/dist/ssr/FacebookLogo";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { TiktokLogoIcon } from "@phosphor-icons/react/dist/ssr/TiktokLogo";
import { XLogoIcon } from "@phosphor-icons/react/dist/ssr/XLogo";
import { YoutubeLogoIcon } from "@phosphor-icons/react/dist/ssr/YoutubeLogo";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import type { ComponentProps } from "react";
import { IconTile } from "@/components/ui/icon-tile";
import { Card } from "@/components/ui/card";
import { ContactRow } from "@/components/ui/contact-row";
import { LinkRow } from "@/components/ui/link-row";
import {
  displayUrl,
  formatPhone,
  mapsUrl,
  whatsappUrl,
} from "@/components/profile/format";
import {
  plainLinksOf,
  socialLinksOf,
  socialNetwork,
  type SocialNetwork,
} from "@/lib/social";
import { ProfileAbout } from "@/components/profile/profile-about";
import { ProfileTop } from "@/components/profile/profile-top";
import { ModulesOfType } from "@/components/profile/modules/profile-modules";
import {
  hasSection,
  PROFILE_SECTIONS,
  sectionGapClass,
  type ProfileSection,
} from "@/lib/profile-sections";
import type { ProfileModule, UserProfile } from "@/types";

const SOCIAL_ICONS: Record<SocialNetwork["id"], typeof GlobeIcon> = {
  linkedin: LinkedinLogoIcon,
  instagram: InstagramLogoIcon,
  github: GithubLogoIcon,
  x: XLogoIcon,
  youtube: YoutubeLogoIcon,
  tiktok: TiktokLogoIcon,
  facebook: FacebookLogoIcon,
  behance: BehanceLogoIcon,
  dribbble: DribbbleLogoIcon,
  whatsapp: WhatsappLogoIcon,
};

function Contacts({ profile }: { profile: UserProfile }) {
  const contacts = [
    profile.phone && {
      key: "whatsapp",
      href: whatsappUrl(profile.phone),
      external: true,
      icon: <WhatsappLogoIcon size={24} aria-hidden="true" />,
      label: "WhatsApp",
      value: formatPhone(profile.phone),
    },
    profile.phone && {
      key: "phone",
      href: `tel:+${profile.phone}`,
      icon: <PhoneIcon size={24} aria-hidden="true" />,
      label: "Telefone",
      value: formatPhone(profile.phone),
    },
    profile.email && {
      key: "email",
      href: `mailto:${profile.email}`,
      icon: <EnvelopeSimpleIcon size={24} aria-hidden="true" />,
      label: "Email",
      value: profile.email,
    },
    profile.location && {
      key: "location",
      href: mapsUrl(profile.location),
      external: true,
      icon: <MapPinIcon size={24} aria-hidden="true" />,
      label: "Localização",
      value: profile.location,
    },
  ].filter((c) => !!c);

  return (
    <ul className="flex flex-col gap-2">
      {contacts.map((c) => (
        <li key={c.key} className="min-w-0">
          <ContactRow
            href={c.href}
            external={c.external}
            icon={c.icon}
            label={c.label}
            value={c.value}
          />
        </li>
      ))}
    </ul>
  );
}

/** Redes sociais: grade de 5 colunas (gap 12) com um tile quadrado por rede, só com o ícone (28); a 6ª rede abre nova linha. */
function Social({ profile }: { profile: UserProfile }) {
  return (
    <ul className="grid grid-cols-5 gap-3">
      {socialLinksOf(profile.socialLinks).map((link) => {
        const net = socialNetwork(link)!;
        const Icon = SOCIAL_ICONS[net.id];
        return (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${net.label} de ${profile.name}`}
              className="group block rounded-tile"
            >
              <IconTile size="social">
                <Icon size={28} aria-hidden="true" />
              </IconTile>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Links comuns (site, portfólio, agenda…): card com linhas, título, URL e seta. */
function Links({ profile }: { profile: UserProfile }) {
  return (
    <Card as="ul" className="divide-y divide-border overflow-hidden px-4">
      {plainLinksOf(profile.socialLinks).map((link) => (
        <li key={link.url}>
          <LinkRow
            href={link.url}
            icon={<GlobeIcon size={24} aria-hidden="true" />}
            label={link.label ?? link.platform}
            detail={displayUrl(link.url)}
          />
        </li>
      ))}
    </Card>
  );
}

/**
 * Todas as seções do perfil, na ordem de PROFILE_SECTIONS (src/lib/profile-sections.ts), pulando as sem conteúdo.
 * Usado na página do perfil e nos cartões do Modo Evento. `top` repassa as props do ProfileTop (compartilhar, QR, capa).
 */
export function ProfileSections({
  profile,
  top,
  sections,
}: {
  profile: UserProfile;
  top?: Omit<ComponentProps<typeof ProfileTop>, "profile">;
  /** Subconjunto a mostrar (a ordem continua a de PROFILE_SECTIONS). Padrão: todas. */
  sections?: readonly ProfileSection[];
}) {
  const visible = PROFILE_SECTIONS.filter(
    (s) => (!sections || sections.includes(s.id)) && hasSection(profile, s.id),
  );

  function content(section: ProfileSection) {
    switch (section) {
      case "about":
        return <ProfileAbout text={profile.bio!} />;
      case "contact":
        return <Contacts profile={profile} />;
      case "social":
        return <Social profile={profile} />;
      case "links":
        return <Links profile={profile} />;
      default:
        return (
          <ModulesOfType
            modules={profile.modules}
            type={section as ProfileModule["type"]}
          />
        );
    }
  }

  return (
    <>
      {visible.map((section, i) =>
        section.id === "identity" ? (
          <ProfileTop key="identity" profile={profile} {...top} />
        ) : (
          <section
            key={section.id}
            className={`flex flex-col gap-3 px-screen lg:px-6 ${sectionGapClass(visible[i - 1].id)}`}
          >
            <h2 className="text-section">{section.title}</h2>
            {content(section.id)}
          </section>
        ),
      )}
    </>
  );
}
