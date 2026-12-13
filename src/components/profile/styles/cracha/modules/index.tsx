"use client";

import Image from "next/image";
import {
  ArrowUpRightIcon,
  CaretDownIcon,
  MapPinIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import { Carousel, type CarouselClasses } from "@/components/profile/shared/modules/carousel";
import { isExternal, mapsCoordsUrl } from "@/components/profile/shared/modules/content";
import { FeaturedIconView } from "@/components/profile/shared/modules/featured-icon";
import { LiteYouTube } from "@/components/profile/shared/modules/lite-youtube";
import type { ModuleSkin } from "@/components/profile/shared/modules/modules-renderer";
import { sectionTitleClass } from "@/components/profile/shared/styles";

/* Crachá: blocos opacos navy, Phosphor bold, títulos 18/600. */
const section = "flex flex-col gap-[var(--gap-title)]";
const block = "rounded-block bg-surface-opaque";

const carousel: CarouselClasses = {
  track:
    "m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  item: "w-[82%] shrink-0 snap-start",
  indicator: "flex items-center justify-center gap-2",
  dot: "h-1.5 w-1.5 rounded-full bg-ice-50 transition-[width,background-color] p-0 border-0 cursor-pointer",
  dotActive: "!w-5 !bg-white",
};

export const crachaModules: ModuleSkin = {
  featured: ({ module: m }) => (
    <section className={section}>
      <h2 className={sectionTitleClass}>{m.title}</h2>
      <ul className="grid grid-cols-2 gap-3">
        {m.items.map((it) => (
          <li key={it.label}>
            <a
              href={it.url}
              {...(isExternal(it.url) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`${block} flex min-h-[112px] flex-col justify-between p-4 text-ice transition-colors hover:bg-surface-opaque-hover`}
            >
              <span className="text-white">
                <FeaturedIconView name={it.icon} size={26} weight="bold" />
              </span>
              <span className="flex items-end justify-between gap-2 text-body font-medium">
                {it.label}
                <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" className="shrink-0 text-ice-70" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  ),

  gallery: ({ module: m }) => (
    <section className={section}>
      <h2 className={sectionTitleClass}>{m.title}</h2>
      <Carousel
        label={m.title}
        classes={carousel}
        items={m.images.map((img) => (
          <div key={img.src} className={`${block} relative aspect-[4/3] overflow-hidden`}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 360px, 80vw" className="object-cover" draggable={false} />
          </div>
        ))}
      />
    </section>
  ),

  faq: ({ module: m }) => (
    <section className={section}>
      <h2 className={sectionTitleClass}>{m.title}</h2>
      <div className="flex flex-col gap-3">
        {m.items.map((it) => (
          <details key={it.question} className={`${block} group`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-body font-medium text-ice [&::-webkit-details-marker]:hidden">
              {it.question}
              <CaretDownIcon size={18} weight="bold" aria-hidden="true" className="shrink-0 text-ice-70 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-4 pb-4 text-body text-ice-85">{it.answer}</p>
          </details>
        ))}
      </div>
    </section>
  ),

  videos: ({ module: m }) => (
    <section className={section}>
      <h2 className={sectionTitleClass}>{m.title}</h2>
      <Carousel
        label={m.title}
        classes={carousel}
        items={m.items.map((v) => (
          <div key={v.youtubeId} className="flex flex-col gap-2">
            <LiteYouTube
              id={v.youtubeId}
              title={v.title}
              className={`${block} relative aspect-video overflow-hidden`}
              thumbClassName="h-full w-full object-cover"
              playClassName="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white"
              playIcon={<PlayIcon size={22} weight="fill" aria-hidden="true" />}
            />
            <p className="text-caption text-ice-85">{v.title}</p>
          </div>
        ))}
      />
    </section>
  ),

  map: ({ module: m }) => (
    <section className={section}>
      <h2 className={sectionTitleClass}>{m.title}</h2>
      <div className={`${block} overflow-hidden`}>
        <div className="relative aspect-[16/9]">
          <Image src="/mock/map-placeholder.svg" alt="" fill unoptimized sizes="(min-width: 1024px) 432px, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-3 p-4">
          <p className="flex items-start gap-2 text-body text-ice">
            <MapPinIcon size={20} weight="bold" aria-hidden="true" className="shrink-0 text-white" />
            {m.address}
          </p>
          <a
            href={mapsCoordsUrl(m.lat, m.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand text-[15px] font-semibold text-white transition-colors hover:bg-[#1a56d0]"
          >
            Abrir no Maps
            <ArrowUpRightIcon size={18} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  ),
};
