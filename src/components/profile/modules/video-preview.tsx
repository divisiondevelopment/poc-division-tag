"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { preloadWhenIdle, useLazy } from "@/lib/use-lazy";

const loadSheet = () => import("@/components/ui/bottom-sheet");

/** Prévia local de vídeo (sem player por enquanto): card 16:9; o toque só abre o sheet "Prévia de vídeo". */
export function VideoPreview({ title, thumb, duration }: { title: string; thumb: string; duration?: string }) {
  const [open, setOpen] = useState(false);
  const sheet = useLazy(loadSheet, open);
  useEffect(() => preloadWhenIdle([loadSheet]), []);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`Prévia de vídeo: ${title}${duration ? `, ${duration}` : ""}`}
        className="card-tactile relative block aspect-video w-full cursor-pointer overflow-hidden rounded-card bg-surface"
      >
        <Image src={thumb} alt="" fill unoptimized={thumb.endsWith(".svg")} sizes="(min-width: 1024px) 322px, 82vw" className="object-cover" draggable={false} />
        <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-primary card-tactile">
          <PlayIcon size={24} weight="fill" aria-hidden="true" />
        </span>
        {duration && (
          <span className="absolute bottom-3 right-3 rounded-chip bg-primary px-2 py-1 text-caption text-bg">{duration}</span>
        )}
      </button>
      {sheet && (
        <sheet.BottomSheet open={open} onClose={() => setOpen(false)} title="Prévia de vídeo" description={title}>
          <p className="text-body text-text-2">O player ainda não está disponível. Esta é só uma prévia do vídeo.</p>
        </sheet.BottomSheet>
      )}
    </>
  );
}
