"use client";

import { useEffect, useRef, useState } from "react";

/** Carrossel nativo (scroll-snap): descobre a página ativa pelo scroll, sem biblioteca. */
export function useCarousel(count: number) {
  const ref = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    function update() {
      raf = 0;
      if (!el) return;
      const items = Array.from(el.children) as HTMLElement[];
      const left = el.scrollLeft;
      let best = 0;
      let dist = Infinity;
      items.forEach((it, i) => {
        const d = Math.abs(it.offsetLeft - el.offsetLeft - left);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      // no fim do trilho o último item pode não alcançar o início: marca o último
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) best = items.length - 1;
      setIndex(best);
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  function goTo(i: number) {
    const el = ref.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
  }

  return { ref, index, goTo };
}
