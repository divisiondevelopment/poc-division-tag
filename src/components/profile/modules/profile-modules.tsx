import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QuickTile } from "@/components/ui/quick-tile";
import type { ProfileModule } from "@/types";
import { blurProps } from "@/lib/blur";
import { Carousel } from "./carousel";
import { isExternal, mapsCoordsUrl, visibleModules } from "./content";
import { FeaturedIconView } from "./featured-icon";
import { LiteYouTube } from "./lite-youtube";

type Of<T extends ProfileModule["type"]> = Extract<ProfileModule, { type: T }>;

function Featured({ module: m }: { module: Of<"featured"> }) {
  return (
    <>
      <ul className="grid grid-cols-2 gap-3">
        {m.items.map((it) => (
          <li key={it.label} className="min-w-0">
            <QuickTile
              href={it.url}
              external={isExternal(it.url)}
              icon={
                <FeaturedIconView name={it.icon} size={24} weight="regular" />
              }
              label={it.label}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

function Gallery({ module: m }: { module: Of<"gallery"> }) {
  return (
    <>
      <Carousel
        label={m.title}
        items={m.images.map((img) => (
          <div
            key={img.src}
            className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 322px, calc((100vw - 40px) * 0.82)"
              {...blurProps(img.src)}
              className="object-cover"
              draggable={false}
            />
          </div>
        ))}
      />
    </>
  );
}

function Videos({ module: m }: { module: Of<"videos"> }) {
  return (
    <>
      <Carousel
        label={m.title}
        items={m.items.map((v) => (
          <div key={v.youtubeId} className="flex flex-col gap-2">
            <LiteYouTube id={v.youtubeId} title={v.title} />
            <p className="text-secondary text-text-2">{v.title}</p>
          </div>
        ))}
      />
    </>
  );
}

function Faq({ module: m }: { module: Of<"faq"> }) {
  return (
    <>
      <div className="flex flex-col gap-3">
        {m.items.map((it) => (
          <Card as="details" key={it.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 text-body font-semibold [&::-webkit-details-marker]:hidden">
              {it.question}
              <CaretDownIcon
                size={20}
                aria-hidden="true"
                className="shrink-0 text-text-2 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="px-5 pb-5 text-body text-text-2">{it.answer}</p>
          </Card>
        ))}
      </div>
    </>
  );
}

function MapModule({ module: m }: { module: Of<"map"> }) {
  return (
    <>
      <Card className="overflow-hidden">
        <div className="relative aspect-[16/9]">
          <Image
            src="/mock/map-placeholder.svg"
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1024px) 440px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 p-5">
          <p className="flex items-start gap-2 text-body">
            <MapPinIcon
              size={24}
              aria-hidden="true"
              className="shrink-0 text-accent-text"
            />
            {m.address}
          </p>
          <ButtonLink
            external
            href={mapsCoordsUrl(m.lat, m.lng)}
            icon={<ArrowUpRightIcon size={20} aria-hidden="true" />}
          >
            Abrir no Maps
          </ButtonLink>
        </div>
      </Card>
    </>
  );
}

/** Módulos de um tipo (a ordem entre os tipos vem de PROFILE_SECTIONS); só os que têm dados. */
export function ModulesOfType({
  modules,
  type,
}: {
  modules?: ProfileModule[];
  type: ProfileModule["type"];
}) {
  const list = visibleModules(modules).filter((m) => m.type === type);
  return (
    <div className="flex flex-col gap-3">
      {list.map((m, i) => {
        switch (m.type) {
          case "featured":
            return <Featured key={i} module={m} />;
          case "gallery":
            return <Gallery key={i} module={m} />;
          case "videos":
            return <Videos key={i} module={m} />;
          case "faq":
            return <Faq key={i} module={m} />;
          case "map":
            return <MapModule key={i} module={m} />;
        }
      })}
    </div>
  );
}
