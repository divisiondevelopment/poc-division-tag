"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** Diferença mínima entre a janela e o visualViewport para considerar o teclado virtual aberto. */
export const KEYBOARD_MIN_PX = 150;

/** Campos que abrem o teclado (checkbox e rádio não abrem). */
export const isTextField = (el: unknown): el is HTMLElement =>
  el instanceof HTMLElement && el.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select');

/** O visualViewport encolheu mais que KEYBOARD_MIN_PX: há teclado virtual (ou algo do tamanho dele) na tela. */
export function visualViewportShrunk(): boolean {
  const vv = window.visualViewport;
  return !!vv && window.innerHeight - vv.height > KEYBOARD_MIN_PX;
}

const subscribeViewport = (cb: () => void) => {
  const vv = window.visualViewport;
  vv?.addEventListener("resize", cb);
  return () => vv?.removeEventListener("resize", cb);
};

/** Foco fora de um campo só conta depois disso: trocar de campo (focusout → focusin) não pisca. */
const BLUR_DEBOUNCE_MS = 120;

/**
 * Teclado virtual aberto sobre `ref` (ex.: um formulário): algum campo de texto dele tem foco (focusin/focusout, com
 * debounce na saída) e o visualViewport confirma, encolhido mais que KEYBOARD_MIN_PX. Com teclado físico o foco
 * existe, mas o viewport não encolhe: devolve false.
 */
export function useVirtualKeyboard(ref: RefObject<HTMLElement | null>, enabled = true): boolean {
  const [focused, setFocused] = useState(false);
  const shrunk = useSyncExternalStore(subscribeViewport, visualViewportShrunk, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onIn = (e: FocusEvent) => {
      if (!isTextField(e.target)) return;
      clearTimeout(timer);
      setFocused(true);
    };
    const onOut = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const active = document.activeElement;
        setFocused(isTextField(active) && el.contains(active));
      }, BLUR_DEBOUNCE_MS);
    };
    el.addEventListener("focusin", onIn);
    el.addEventListener("focusout", onOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("focusin", onIn);
      el.removeEventListener("focusout", onOut);
      setFocused(false);
    };
  }, [ref, enabled]);

  return enabled && focused && shrunk;
}
