"use client";

import type { ReactNode } from "react";
import { useCarousel } from "./use-carousel";

export type CarouselClasses = {
  track: string;
  item: string;
  indicator: string;
  dot: string;
  dotActive: string;
};

/** Trilho com scroll-snap + indicador (barra ativa longa e pontos). O estilo vem de quem usa. */
export function Carousel({
  label,
  items,
  classes,
}: {
  label: string;
  items: ReactNode[];
  classes: CarouselClasses;
}) {
  const { ref, index, goTo } = useCarousel(items.length);
  return (
    <>
      <ul ref={ref} role="group" aria-roledescription="carrossel" aria-label={label} tabIndex={0} className={classes.track}>
        {items.map((node, i) => (
          <li key={i} className={classes.item} aria-label={`${i + 1} de ${items.length}`}>
            {node}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className={classes.indicator} role="group" aria-label="Páginas">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir para ${i + 1} de ${items.length}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`${classes.dot} ${i === index ? classes.dotActive : ""}`}
            />
          ))}
        </div>
      )}
    </>
  );
}
