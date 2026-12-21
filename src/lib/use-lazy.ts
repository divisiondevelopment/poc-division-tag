"use client";

import { useEffect, useState } from "react";

/**
 * Carrega um módulo sob demanda (import()) quando `enabled` fica true e o mantém depois de carregado.
 * Devolve null enquanto não chegou: o chamador mostra um espaço reservado do mesmo tamanho.
 */
export function useLazy<T>(load: () => Promise<T>, enabled: boolean): T | null {
  const [mod, setMod] = useState<T | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    void load().then((m) => {
      if (live) setMod(m);
    });
    return () => {
      live = false;
    };
  }, [enabled, load]);
  return mod;
}

/** Baixa os módulos em ociosidade, depois da hidratação: fora do first load, mas prontos antes do primeiro toque. */
export function preloadWhenIdle(
  loaders: Array<() => Promise<unknown>>,
): () => void {
  const run = () => loaders.forEach((l) => void l());
  // Safari não tem requestIdleCallback: cai para um timeout
  const idle = (
    window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    }
  ).requestIdleCallback;
  if (idle) {
    const id = idle.call(window, run, { timeout: 4000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(run, 2000);
  return () => clearTimeout(id);
}
