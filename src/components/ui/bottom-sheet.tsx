"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { IconButton } from "@/components/ui/icon-button";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  /** Título no estilo Seção, centralizado (o X continua à direita). */
  centerTitle?: boolean;
  /**
   * Rodapé fixo (ex.: botões): o sheet fica na altura do conteúdo, até 12 abaixo da safe-area do topo no mobile;
   * se passar disso, só o corpo rola e o rodapé fica preso, 16 acima da safe-area.
   */
  footer?: ReactNode;
  children: ReactNode;
};

/** Fecha ao soltar a alça depois de arrastar 120 px para baixo, ou num gesto rápido (> 0,5 px/ms). */
const DRAG_CLOSE_PX = 120;
const DRAG_CLOSE_VELOCITY = 0.5;

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Bottom sheet: raio 32 nos cantos de cima, sobre um scrim. No desktop vira um diálogo centralizado.
 * Fecha com Esc, toque no scrim ou no X; prende o foco e trava a rolagem da página enquanto aberto.
 */
export function BottomSheet({ open, onClose, title, description, centerTitle = false, footer, children }: BottomSheetProps) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  // teclado virtual: o visualViewport encolhe e o sheet acompanha (altura e topo do visual viewport)
  const [viewport, setViewport] = useState<{ top: number; height: number } | null>(null);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<{ y: number; t: number } | null>(null);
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

  // arrastar a alça para baixo fecha (o painel acompanha o dedo; abaixo do limite volta ao lugar)
  function onDragStart(e: PointerEvent<HTMLDivElement>) {
    dragStart.current = { y: e.clientY, t: e.timeStamp };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onDragMove(e: PointerEvent<HTMLDivElement>) {
    if (dragStart.current) setDrag(Math.max(0, e.clientY - dragStart.current.y));
  }
  function onDragEnd(e: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current;
    dragStart.current = null;
    setDrag(0);
    if (!start) return;
    const dy = e.clientY - start.y;
    if (dy > DRAG_CLOSE_PX || dy / Math.max(1, e.timeStamp - start.t) > DRAG_CLOSE_VELOCITY) onClose();
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-screen"
      style={viewport ? { top: viewport.top, height: viewport.height } : undefined}
    >
      <div data-sheet-scrim className="absolute inset-0 animate-fade-in bg-primary/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onFocus={keepFocusedVisible}
        style={drag ? { transform: `translateY(${drag}px)` } : undefined}
        className={`relative flex w-full max-w-[440px] animate-sheet-in flex-col gap-6 rounded-t-hero bg-bg px-screen pt-3 outline-none transition-transform lg:rounded-hero ${
          drag ? "duration-0" : "duration-200"
        } ${
          footer
            ? "max-h-full overflow-hidden max-lg:max-h-[calc(100%-env(safe-area-inset-top)-12px)]"
            : "max-h-full overflow-y-auto pb-8"
        }`}
      >
        {/* alça: área de toque de 24 de altura na largura toda; arrastar para baixo fecha */}
        <div
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
          className="-mx-screen -mb-2 -mt-3 flex h-6 shrink-0 cursor-grab touch-none items-center justify-center lg:hidden"
          aria-hidden="true"
        >
          <div className="h-1 w-10 rounded-full bg-border" />
        </div>
        {centerTitle ? (
          <div className="relative flex min-h-11 items-center justify-center px-14">
            <h2 id={titleId} className="text-center text-section">
              {title}
            </h2>
            <IconButton label="Fechar" icon={<XIcon size={24} aria-hidden="true" />} onClick={onClose} className="absolute right-0 top-0" />
          </div>
        ) : (
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id={titleId} className="text-title">
              {title}
            </h2>
            {description && <p className="text-secondary text-text-2">{description}</p>}
          </div>
          <IconButton label="Fechar" icon={<XIcon size={24} aria-hidden="true" />} onClick={onClose} />
        </div>
        )}
        {footer ? (
          <>
            {/* corpo na altura do conteúdo; rola (sem barra, para a largura não variar) quando o sheet chega ao limite.
                32 até o rodapé (gap entre seções): os 8 do pb ficam no fim da área rolável + os 24 do gap do painel */}
            <div className="-mx-screen -mt-2 flex min-h-0 shrink flex-col gap-6 overflow-y-auto px-screen py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>
            <div className="shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:pb-8">{footer}</div>
          </>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
