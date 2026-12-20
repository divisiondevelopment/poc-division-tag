"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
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
  // teclado virtual: o visualViewport encolhe e o sheet acompanha (altura e topo do visual viewport)
  const [viewport, setViewport] = useState<{ top: number; height: number } | null>(null);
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

  useEffect(() => {
    const vv = window.visualViewport;
    if (!open || !vv) return;
    const update = () => setViewport(window.innerHeight - vv.height > 100 ? { top: vv.offsetTop, height: vv.height } : null);
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      setViewport(null);
    };
  }, [open]);

  // campo focado entra na tela (depois da animação do teclado)
  function keepFocusedVisible(e: FocusEvent<HTMLElement>) {
    const el = e.target;
    if (!el.matches("input, textarea, select")) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" }), 300);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-screen"
      style={viewport ? { top: viewport.top, height: viewport.height } : undefined}
    >
      <div className="absolute inset-0 animate-fade-in bg-primary/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onFocus={keepFocusedVisible}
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
