"use client";

import { useEffect, useRef, useState } from "react";

/** Sobre: Corpo 16/24 em `text-2`, no máximo 3 linhas; se passar, "Ler mais" / "Ler menos" (sem animar a altura). */
export function ProfileAbout({ text }: { text: string }) {
  const p = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = p.current;
    if (!el || expanded) return;
    const measure = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text, expanded]);

  return (
    <div className="flex flex-col items-start gap-2">
      <p ref={p} className={`text-body text-text-2 ${expanded ? "" : "line-clamp-3"}`}>
        {text}
      </p>
      {(overflowing || expanded) && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)} className="text-secondary font-semibold text-primary">
          {expanded ? "Ler menos" : "Ler mais"}
        </button>
      )}
    </div>
  );
}
