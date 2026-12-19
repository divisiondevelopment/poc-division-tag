"use client";

import type { ReactNode } from "react";
import { useCarousel } from "./use-carousel";

/** Trilho com scroll-snap e indicador (barra ativa longa, pontos nos demais). Cada item ocupa 82% da largura. */
export function Carousel({ label, items }: { label: string; items: ReactNode[] }) {
  const { ref, index, goTo } = useCarousel(items.length);
  return (
    <div className="flex flex-col gap-3">
      <ul
        ref={ref}
        role="group"
        aria-roledescription="carrossel"
        aria-label={label}
        tabIndex={0}
        className="m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((node, i) => (
          <li key={i} className="w-[82%] shrink-0 snap-start" aria-label={`${i + 1} de ${items.length}`}>
            {node}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="flex items-center justify-center gap-2" role="group" aria-label="Páginas">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir para ${i + 1} de ${items.length}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-[width,background-color] ${i === index ? "w-5 bg-primary" : "w-1.5 bg-border"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
