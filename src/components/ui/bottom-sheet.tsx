"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { XIcon } from "@phosphor-icons/react";
import { IconButton } from "@/components/ui/icon-button";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
};

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Bottom sheet: raio 32 nos cantos de cima, sobre um scrim. No desktop vira um diálogo centralizado.
 * Fecha com Esc, toque no scrim ou no X; prende o foco e trava a rolagem da página enquanto aberto.
 */
export function BottomSheet({ open, onClose, title, description, children }: BottomSheetProps) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-screen">
      <div className="absolute inset-0 animate-fade-in bg-primary/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex max-h-full w-full max-w-[440px] animate-sheet-in flex-col gap-6 overflow-y-auto rounded-t-hero bg-bg px-screen pb-8 pt-3 outline-none lg:rounded-hero"
      >
        <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border lg:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id={titleId} className="text-title">
              {title}
            </h2>
            {description && <p className="text-secondary text-text-2">{description}</p>}
          </div>
          <IconButton label="Fechar" icon={<XIcon size={24} aria-hidden="true" />} onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
}
