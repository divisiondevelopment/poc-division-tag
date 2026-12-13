"use client";

import Image from "next/image";
import { ArrowUpRightIcon, CaretDownIcon, MapPinIcon, PlayIcon } from "@phosphor-icons/react";
import { Carousel, type CarouselClasses } from "@/components/profile/shared/modules/carousel";
import { isExternal, mapsCoordsUrl } from "@/components/profile/shared/modules/content";
import { FeaturedIconView } from "@/components/profile/shared/modules/featured-icon";
import { LiteYouTube } from "@/components/profile/shared/modules/lite-youtube";
import type { ModuleSkin } from "@/components/profile/shared/modules/modules-renderer";
import base from "../cartao.module.css";
import m from "./modules.module.css";

/* Cartão: blocos #EEF4FC, Phosphor light, títulos 22/500. */
const carousel: CarouselClasses = {
  track: m.track,
  item: m.item,
  indicator: m.indicator,
  dot: m.dot,
  dotActive: m.dotActive,
};

export const cartaoModules: ModuleSkin = {
  featured: ({ module: mod }) => (
    <section>
      <h2 className={base.sectionTitle}>{mod.title}</h2>
      <ul className={m.featuredGrid}>
        {mod.items.map((it) => (
          <li key={it.label}>
            <a
              href={it.url}
              {...(isExternal(it.url) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={m.featured}
            >
              <span className={m.featuredIcon}>
                <FeaturedIconView name={it.icon} size={28} weight="light" />
              </span>
              <span className={m.featuredFoot}>
                {it.label}
                <ArrowUpRightIcon size={16} weight="light" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  ),

  gallery: ({ module: mod }) => (
    <section>
      <h2 className={base.sectionTitle}>{mod.title}</h2>
      <Carousel
        label={mod.title}
        classes={carousel}
        items={mod.images.map((img) => (
          <div key={img.src} className={m.media}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 420px, 80vw" className={m.cover} draggable={false} />
          </div>
        ))}
      />
    </section>
  ),

  faq: ({ module: mod }) => (
    <section>
      <h2 className={base.sectionTitle}>{mod.title}</h2>
      <div className={m.faqList}>
        {mod.items.map((it) => (
          <details key={it.question} className={m.faq}>
            <summary className={m.faqSummary}>
              {it.question}
              <CaretDownIcon size={18} weight="light" aria-hidden="true" className={m.faqChevron} />
            </summary>
            <p className={m.faqAnswer}>{it.answer}</p>
          </details>
        ))}
      </div>
    </section>
  ),

  videos: ({ module: mod }) => (
    <section>
      <h2 className={base.sectionTitle}>{mod.title}</h2>
      <Carousel
        label={mod.title}
        classes={carousel}
        items={mod.items.map((v) => (
          <div key={v.youtubeId} className={m.videoItem}>
            <LiteYouTube
              id={v.youtubeId}
              title={v.title}
              className={`${m.media} ${m.video}`}
              thumbClassName={m.cover}
              playClassName={m.play}
              playIcon={<PlayIcon size={22} weight="fill" aria-hidden="true" />}
            />
            <p className={m.caption}>{v.title}</p>
          </div>
        ))}
      />
    </section>
  ),

  map: ({ module: mod }) => (
    <section>
      <h2 className={base.sectionTitle}>{mod.title}</h2>
      <div className={m.map}>
        <div className={m.mapImg}>
          <Image src="/mock/map-placeholder.svg" alt="" fill unoptimized sizes="(min-width: 1024px) 480px, 100vw" className={m.cover} />
        </div>
        <div className={m.mapBody}>
          <p className={m.address}>
            <MapPinIcon size={22} weight="light" aria-hidden="true" />
            {mod.address}
          </p>
          <a href={mapsCoordsUrl(mod.lat, mod.lng)} target="_blank" rel="noopener noreferrer" className={m.mapBtn}>
            Abrir no Maps
            <ArrowUpRightIcon size={18} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  ),
};
