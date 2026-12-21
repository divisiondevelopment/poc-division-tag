"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { youtubeEmbed, youtubeThumb } from "./content";

/** Lite embed: só a miniatura até o toque; o iframe (youtube-nocookie) nasce depois do clique. */
export function LiteYouTube({ id, title, duration }: { id: string; title: string; duration?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="card-tactile relative aspect-video overflow-hidden rounded-card bg-surface">
      {playing ? (
        <iframe
          src={youtubeEmbed(id)}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Reproduzir: ${title}${duration ? `, ${duration}` : ""}`}
          className="absolute inset-0 block h-full w-full cursor-pointer border-0 bg-transparent p-0"
        >
          <Image
            src={youtubeThumb(id)}
            alt=""
            fill
            sizes="(min-width: 1024px) 322px, 82vw"
            className="object-cover"
            draggable={false}
          />
          <span className="card-tactile absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-primary">
            <PlayIcon size={24} weight="fill" aria-hidden="true" />
          </span>
          {duration && (
            <span className="absolute bottom-3 right-3 rounded-chip bg-primary px-2 py-1 text-caption text-bg">{duration}</span>
          )}
        </button>
      )}
    </div>
  );
}
