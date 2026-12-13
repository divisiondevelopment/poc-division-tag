"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowsLeftRightIcon,
  CaretRightIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  GlobeIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  PhoneIcon,
  ShareNetworkIcon,
  UserPlusIcon,
} from "@phosphor-icons/react";
import { ContactExchangeForm } from "@/components/profile/shared/contact-exchange-form";
import { displayUrl, formatPhone, getInitials, mapsUrl, roleAtCompany } from "@/components/profile/shared/format";
import { ProfileModules } from "@/components/profile/shared/modules/modules-renderer";
import { cartaoModules } from "@/components/profile/styles/cartao/modules";
import { useProfileActions } from "@/components/profile/shared/use-profile-actions";
import type { UserProfile } from "@/types";
import styles from "./cartao.module.css";

const SOCIAL_ICONS: Record<string, ReactNode> = {
  linkedin: <LinkedinLogoIcon size={28} weight="fill" />,
  instagram: <InstagramLogoIcon size={28} weight="fill" />,
  github: <GithubLogoIcon size={28} weight="fill" />,
  website: <GlobeIcon size={28} weight="fill" />,
};

const DEFAULT_FOCUS = { x: 50, y: 20, zoom: 1 };

type Row = { key: string; icon: ReactNode; text: string; href: string; external?: boolean };

function contactRows(p: UserProfile): Row[] {
  const L = { size: 22, weight: "light" } as const;
  const rows: Row[] = [];
  if (p.phone) rows.push({ key: "tel", icon: <PhoneIcon {...L} />, text: formatPhone(p.phone), href: `tel:+${p.phone}` });
  if (p.email) rows.push({ key: "mail", icon: <EnvelopeSimpleIcon {...L} />, text: p.email, href: `mailto:${p.email}` });
  if (p.website)
    rows.push({ key: "site", icon: <GlobeIcon {...L} />, text: displayUrl(p.website), href: p.website, external: true });
  if (p.location)
    rows.push({ key: "maps", icon: <MapPinIcon {...L} />, text: p.location, href: mapsUrl(p.location), external: true });
  return rows;
}

export default function CartaoProfile({ profile, page }: { profile: UserProfile; page: string }) {
  const { showExchange, openExchange, closeExchange, saveContact, share } = useProfileActions(profile);
  const rows = contactRows(profile);
  const logo = profile.companyLogoDark;
  const focus = { ...DEFAULT_FOCUS, ...profile.photoFocus };

  return (
    <>
      {showExchange && (
        <ContactExchangeForm
          profileName={profile.name}
          page={page}
          profileAvatar={profile.avatar}
          profileAvatarFallback={getInitials(profile.name)}
          onBack={closeExchange}
          variant="light"
        />
      )}

      <header className={styles.cover}>
        {profile.coverImage && (
          <Image
            src={profile.coverImage}
            alt=""
            fill
            priority
            unoptimized={profile.coverImage.endsWith(".svg")}
            sizes="100vw"
            className={styles.coverImg}
          />
        )}
        <button type="button" onClick={share} aria-label="Compartilhar" className={styles.share}>
          <ShareNetworkIcon size={20} weight="fill" aria-hidden="true" />
        </button>
      </header>

      <div className={styles.band}>
        <div className={styles.col}>
          <section className={styles.card} aria-label={`Cartão de ${profile.name}`}>
            <div className={styles.cardText}>
              <h1 className={styles.name}>{profile.name}</h1>
              {/* Sem cargo e sem logo, a empresa vira o rodapé em destaque (não repete a frase) */}
              {(profile.role || logo) && <p className={styles.desc}>{roleAtCompany(profile.role, profile.company)}</p>}
              <div className={styles.foot}>
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- SVG de marca, sem otimização
                  <img src={logo} alt={`Logo ${profile.company}`} className={styles.logo} />
                ) : (
                  <span className={styles.company}>{profile.company}</span>
                )}
              </div>
            </div>
            <div className={styles.photo}>
              {profile.avatar && (
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 240px, 46vw"
                  className={styles.photoImg}
                  style={{
                    objectPosition: `${focus.x}% ${focus.y}%`,
                    transformOrigin: `${focus.x}% ${focus.y}%`,
                    transform: focus.zoom === 1 ? undefined : `scale(${focus.zoom})`,
                  }}
                />
              )}
            </div>
          </section>

          <div className={styles.ctas}>
            <button type="button" onClick={openExchange} className={`${styles.cta} ${styles.ctaPrimary}`}>
              <ArrowsLeftRightIcon size={20} weight="bold" aria-hidden="true" />
              Trocar contato
            </button>
            <button type="button" onClick={saveContact} className={`${styles.cta} ${styles.ctaSecondary}`}>
              <UserPlusIcon size={20} weight="bold" aria-hidden="true" />
              Salvar contato
            </button>
          </div>
        </div>
      </div>

      <div className={styles.sheet}>
        <div className={`${styles.col} ${styles.sheetBody}`}>
          {profile.bio && (
            <section>
              <h2 className={styles.sectionTitle}>Sobre</h2>
              <p className={styles.about}>{profile.bio}</p>
            </section>
          )}

          {profile.socialLinks.length > 0 && (
            <section>
              <h2 className={styles.sectionTitle}>Redes</h2>
              <ul className={styles.socials}>
                {profile.socialLinks.map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label ?? link.platform}
                      className={styles.social}
                    >
                      {SOCIAL_ICONS[link.platform.toLowerCase()] ?? <GlobeIcon size={28} weight="fill" />}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ProfileModules modules={profile.modules} skin={cartaoModules} />

          {rows.length > 0 && (
            <section>
              <h2 className={styles.sectionTitle}>Contato</h2>
              <ul className={styles.list}>
                {rows.map((row) => (
                  <li key={row.key}>
                    <a
                      href={row.href}
                      {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={styles.row}
                    >
                      <span className={styles.rowIcon}>{row.icon}</span>
                      <span className={styles.rowValue}>{row.text}</span>
                      <CaretRightIcon size={18} weight="light" aria-hidden="true" className={styles.caret} />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <footer className={styles.footer}>
            <p>
              Powered by{" "}
              <a href="https://divisiondev.com.br" target="_blank" rel="noopener noreferrer">
                Division Development
              </a>
            </p>
            <Link href="/division-tag">O que é o Division Tag?</Link>
          </footer>
        </div>
      </div>
    </>
  );
}
