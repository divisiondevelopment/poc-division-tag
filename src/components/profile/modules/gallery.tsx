"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { IconButton } from "@/components/ui/icon-button";
import { preloadWhenIdle, useLazy } from "@/lib/use-lazy";
import { blurProps } from "@/lib/blur";
import { Carousel } from "./carousel";

type GalleryImage = { src: string; alt: string };

const loadSheet = () => import("@/components/ui/bottom-sheet");

/** Galeria: o mesmo carrossel dos Vídeos (cards 4:3, raio card). O toque abre a imagem no sheet, com navegação entre as fotos. */
export function Gallery({ title, images }: { title: string; images: GalleryImage[] }) {
  const [current, setCurrent] = useState<number | null>(null);
  const open = current !== null;
  const sheet = useLazy(loadSheet, open);
  useEffect(() => preloadWhenIdle([loadSheet]), []);

  const step = useCallback(
    (delta: number) => setCurrent((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, step]);

  const img = current !== null ? images[current] : null;

  return (
    <>
      <Carousel
        label={title}
        items={images.map((it, i) => (
            <button
              key={it.src}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Abrir imagem ${i + 1} de ${images.length}: ${it.alt}`}
              aria-haspopup="dialog"
              className="card-tactile relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-card bg-surface"
            >
              <Image
                src={it.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 322px, 82vw"
                {...blurProps(it.src)}
                className="object-cover"
                draggable={false}
              />
            </button>
        ))}
      />
      {sheet && img && (
        <sheet.BottomSheet
          open={open}
          onClose={() => setCurrent(null)}
          title={title}
          description={`${(current ?? 0) + 1} de ${images.length}`}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="440px"
              className="object-cover"
              draggable={false}
            />
          </div>
          {images.length > 1 && (
            <div className="flex items-center justify-between">
              <IconButton label="Imagem anterior" icon={<CaretLeftIcon size={24} aria-hidden="true" />} onClick={() => step(-1)} />
              <p className="text-secondary text-text-2" aria-live="polite">
                {img.alt}
              </p>
              <IconButton label="Próxima imagem" icon={<CaretRightIcon size={24} aria-hidden="true" />} onClick={() => step(1)} />
            </div>
          )}
        </sheet.BottomSheet>
      )}
    </>
  );
}
