import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon-tile";
import { LinkRow } from "@/components/ui/link-row";
import type { ProfileModule } from "@/types";
import { Carousel } from "./carousel";
import { mapsEmbedUrl, mapsModuleUrl, visibleModules } from "./content";
import { FeaturedIconView } from "./featured-icon";
import { Faq } from "./faq";
import { Gallery } from "./gallery";
import { LiteYouTube } from "./lite-youtube";
import { VideoPreview } from "./video-preview";

type Of<T extends ProfileModule["type"]> = Extract<ProfileModule, { type: T }>;

function Featured({ module: m }: { module: Of<"featured"> }) {
  return (
    <Card as="ul" className="divide-y divide-border overflow-hidden px-4">
      {m.items.map((it) => {
        const icon = <FeaturedIconView name={it.icon} size={24} weight="regular" />;
        return (
          <li key={it.label}>
            {it.url ? (
              <LinkRow href={it.url} icon={icon} label={it.label} detail={it.detail} wrapDetail />
            ) : (
              <div className="flex items-center gap-4 py-3">
                <IconTile>{icon}</IconTile>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-body font-semibold">{it.label}</span>
                  {it.detail && <span className="text-secondary text-text-2">{it.detail}</span>}
                </span>
              </div>
            )}
          </li>
        );
      })}
    </Card>
  );
}

function Videos({ module: m }: { module: Of<"videos"> }) {
  return (
    <Carousel
      label={m.title}
      items={m.items.map((v) => (
        <div key={v.youtubeId ?? v.title} className="flex flex-col gap-2">
          {v.youtubeId ? (
            <LiteYouTube id={v.youtubeId} title={v.title} duration={v.duration} />
          ) : v.thumb ? (
            <VideoPreview title={v.title} thumb={v.thumb} duration={v.duration} />
          ) : null}
          <p className="text-secondary text-text-2">{v.title}</p>
        </div>
      ))}
    />
  );
}

function MapModule({ module: m }: { module: Of<"map"> }) {
  return (
    <Card className="overflow-hidden">
      {/* altura fixa no contêiner; o iframe o preenche por inteiro (sem cair no tamanho padrão de 300x150) */}
      <div className="relative h-50 w-full lg:h-60">
        <iframe
          src={mapsEmbedUrl(m.address)}
          title={`Mapa de ${m.address}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 block size-full border-0"
        />
      </div>
      <div className="flex flex-col gap-3 p-5">
        <p className="flex items-start gap-2 text-body">
          <MapPinIcon size={24} aria-hidden="true" className="shrink-0 text-brand-text" />
          <span className="min-w-0 [overflow-wrap:anywhere]">{m.address}</span>
        </p>
        <ButtonLink variant="secondary" external href={mapsModuleUrl(m)} icon={<ArrowUpRightIcon size={20} aria-hidden="true" />}>
          Abrir no Maps
        </ButtonLink>
      </div>
    </Card>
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
            return <Gallery key={i} title={m.title} images={m.images} />;
          case "videos":
            return <Videos key={i} module={m} />;
          case "faq":
            return <Faq key={i} items={m.items} />;
          case "map":
            return <MapModule key={i} module={m} />;
        }
      })}
    </div>
  );
}
