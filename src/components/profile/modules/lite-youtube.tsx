"use client";

import { useState } from "react";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { youtubeEmbed, youtubeThumb } from "./content";

/** Lite embed: só a miniatura até o toque; o iframe (youtube-nocookie) nasce depois do clique. */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-card bg-surface">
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
          aria-label={`Reproduzir: ${title}`}
          className="absolute inset-0 block h-full w-full cursor-pointer border-0 bg-transparent p-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- miniatura remota do YouTube */}
          <img src={youtubeThumb(id)} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
          <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-bg">
            <PlayIcon size={24} weight="fill" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
