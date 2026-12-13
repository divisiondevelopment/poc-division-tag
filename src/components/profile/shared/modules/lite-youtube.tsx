"use client";

import { useState, type ReactNode } from "react";
import { youtubeEmbed, youtubeThumb } from "./content";

/** Lite embed: só a miniatura até o toque; o iframe (youtube-nocookie) nasce depois do clique. */
export function LiteYouTube({
  id,
  title,
  className,
  thumbClassName,
  playClassName,
  playIcon,
}: {
  id: string;
  title: string;
  className: string;
  thumbClassName: string;
  playClassName: string;
  playIcon: ReactNode;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={className}>
      {playing ? (
        <iframe
          src={youtubeEmbed(id)}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Reproduzir: ${title}`} className="absolute inset-0 block h-full w-full cursor-pointer border-0 bg-transparent p-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- miniatura remota do YouTube */}
          <img src={youtubeThumb(id)} alt="" loading="lazy" draggable={false} className={thumbClassName} />
          <span className={playClassName}>{playIcon}</span>
        </button>
      )}
    </div>
  );
}
