"use client";

import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { IconButton } from "@/components/ui/icon-button";
import { Portal } from "@/components/ui/portal";
import { isTextField, visualViewportShrunk } from "@/lib/virtual-keyboard";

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

/*
 * Trava da rolagem da página (contada: mais de um sheet aberto trava uma vez só). `overflow: hidden` não basta no
 * iOS: ao focar um campo, o Safari rola a página por trás para "mostrar" o input. Com o body em position: fixed e
 * top: -scrollY não há o que rolar; ao fechar, o scroll volta para onde estava.
 */
let bodyLocks = 0;
let bodyRestore: (() => void) | null = null;
function lockBody() {
  if (bodyLocks++ > 0) return;
  const body = document.body;
  const y = window.scrollY;
  const previous = body.getAttribute("style");
  Object.assign(body.style, { position: "fixed", top: `-${y}px`, left: "0", right: "0", width: "100%", overflow: "hidden" });
  bodyRestore = () => {
    if (previous === null) body.removeAttribute("style");
    else body.setAttribute("style", previous);
    window.scrollTo({ top: y, behavior: "instant" });
  };
}
function unlockBody() {
  if (--bodyLocks > 0) return;
  bodyRestore?.();
  bodyRestore = null;
}

/** Campo com foco entra na área visível do corpo (o mínimo necessário; a folga vem do scroll-margin dos inputs). */
function revealFocusedIn(container: HTMLElement | null) {
  const active = document.activeElement;
  if (isTextField(active) && container?.contains(active)) active.scrollIntoView({ block: "nearest" });
}

/** Tudo do body vira inert enquanto o sheet está aberto, menos as camadas em portal (`data-overlay`: sheets, toast). */
function inertPage(): () => void {
  const touched: HTMLElement[] = [];
  for (const el of Array.from(document.body.children)) {
    if (!(el instanceof HTMLElement) || el.inert || el.hasAttribute("data-overlay") || el.tagName === "SCRIPT") continue;
    el.inert = true;
    touched.push(el);
  }
  return () => touched.forEach((el) => (el.inert = false));
}

/**
 * Bottom sheet: raio 32 nos cantos de cima, sobre um scrim. No desktop vira um diálogo centralizado.
 * Fecha com Esc, toque no scrim ou no X; prende o foco, trava a rolagem da página e deixa o resto inerte enquanto aberto.
 * Renderizado em portal no body (z 80, acima da barra flutuante e do seletor de paleta; o toast fica em 90).
 * Teclado virtual: o sheet fica na altura do visualViewport e só o corpo rola; o campo com foco entra na área visível.
 */
export function BottomSheet({ open, onClose, title, description, centerTitle = false, footer, children }: BottomSheetProps) {
  const titleId = useId();
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<{ y: number; t: number } | null>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lockBody();
    const restoreInert = inertPage();
    panel.current?.focus({ preventScroll: true });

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
      restoreInert();
      unlockBody();
      previous?.focus({ preventScroll: true });
    };
  }, [open]);

  // Teclado virtual: com o visualViewport encolhido (KEYBOARD_MIN_PX), o sheet ocupa só a área visível (topo e altura
  // do visualViewport). Escrito direto no estilo, um rAF por mudança, sem render do React: acompanha o teclado sem atraso.
  useEffect(() => {
    const vv = window.visualViewport;
    const el = root.current;
    if (!open || !vv || !el) return;
    let frame = 0;
    const apply = (reveal: boolean) => {
      frame = 0;
      const keyboard = visualViewportShrunk();
      el.style.top = keyboard ? `${vv.offsetTop}px` : "";
      el.style.height = keyboard ? `${vv.height}px` : "";
      if (keyboard && reveal) revealFocusedIn(panel.current);
    };
    // resize: o teclado abriu/fechou (o campo focado volta à vista); scroll: o Safari moveu o visualViewport
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => apply(true));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => apply(false));
    };
    apply(false);
    vv.addEventListener("resize", onResize);
    vv.addEventListener("scroll", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      vv.removeEventListener("resize", onResize);
      vv.removeEventListener("scroll", onScroll);
      el.style.top = "";
      el.style.height = "";
    };
  }, [open]);

  const revealFocused = () => revealFocusedIn(panel.current);
  // ao focar: se o teclado já está aberto (troca de campo), na hora; senão o resize do visualViewport cuida,
  // com uma segunda chance depois da animação do teclado
  function onFieldFocus(e: { target: EventTarget }) {
    if (!isTextField(e.target)) return;
    if (visualViewportShrunk()) requestAnimationFrame(revealFocused);
    else setTimeout(revealFocused, 350);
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
    <Portal>
    <div ref={root} data-overlay className="fixed inset-0 z-[80] flex items-end justify-center lg:items-center lg:p-screen">
      {/* scrim fixo na tela toda (não encolhe com o visualViewport): enquanto o teclado anima, nenhuma faixa da página
          aparece sem scrim entre o sheet e o teclado */}
      <div data-sheet-scrim className="fixed inset-0 animate-fade-in bg-primary/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onFocus={onFieldFocus}
        style={drag ? { transform: `translateY(${drag}px)` } : undefined}
        // overflow-clip (não hidden): o painel não é contêiner de rolagem, então o scrollIntoView rola só o corpo
        className={`relative flex max-h-full w-full max-w-[440px] animate-sheet-in flex-col gap-6 overflow-clip rounded-t-hero bg-bg px-screen pt-3 outline-none transition-transform lg:rounded-hero ${
          drag ? "duration-0" : "duration-200"
        } ${footer ? "max-lg:max-h-[calc(100%-env(safe-area-inset-top)-12px)]" : ""}`}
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
        {/* corpo na altura do conteúdo; só ele rola (sem barra, para a largura não variar) quando o sheet chega ao
            limite: alça e título ficam no lugar. Com rodapé, 32 até ele (8 do pb + 24 do gap do painel); sem rodapé, 32
            no fim. scroll-margin nos campos: rótulo acima e erro/dica abaixo entram junto no scrollIntoView. */}
        <div
          className={`-mx-screen -mt-2 flex min-h-0 shrink flex-col gap-6 overflow-y-auto overscroll-contain px-screen pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&_input]:scroll-mt-10 [&_input]:scroll-mb-10 ${
            footer ? "pb-2" : "pb-8"
          }`}
        >
          {children}
        </div>
        {footer && <div className="shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:pb-8">{footer}</div>}
      </div>
    </div>
    </Portal>
  );
}
