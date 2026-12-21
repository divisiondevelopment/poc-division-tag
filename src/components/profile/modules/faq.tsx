"use client";

import { useId, useState } from "react";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { Card } from "@/components/ui/card";

/** Perguntas frequentes: accordion em um único card, uma aberta por vez (button + aria-expanded), sem animação. */
export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <Card className="divide-y divide-border overflow-hidden">
      {items.map((it, i) => {
        const expanded = open === i;
        const Icon = expanded ? MinusIcon : PlusIcon;
        return (
          <div key={it.question}>
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={expanded}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-body font-medium transition-colors hover:bg-bg/60"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">{it.question}</span>
                <Icon size={20} aria-hidden="true" className="shrink-0 text-text-2" />
              </button>
            </h3>
            <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} hidden={!expanded}>
              <p className="px-5 pb-4 text-secondary text-text-2">{it.answer}</p>
            </div>
          </div>
        );
      })}
    </Card>
  );
}
