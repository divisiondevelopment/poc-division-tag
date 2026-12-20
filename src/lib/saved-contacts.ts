"use client";

import { useCallback, useSyncExternalStore } from "react";

const key = (page: string) => `contact-saved:${page}`;

export type Platform = "ios" | "android" | "desktop";

export function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  // iPadOS 13+ se apresenta como Mac, mas tem tela de toque
  if (
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  )
    return "ios";
  if (/Android/.test(ua)) return "android";
  return "desktop";
}

export const SAVE_INSTRUCTION: Record<Platform, string> = {
  ios: "Toque em Criar novo contato na próxima tela.",
  android: "Abra o arquivo baixado para adicionar aos contatos.",
  desktop: "Arquivo .vcf baixado.",
};

const PREFIX = "contact-saved:";
const listeners = new Set<() => void>();

function snapshot(): string {
  const found: string[] = [];
  try {
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k?.startsWith(PREFIX)) found.push(k.slice(PREFIX.length));
    }
  } catch {
    // sessionStorage indisponível
  }
  return found.sort().join("|");
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => void listeners.delete(onChange);
}

/** Contatos já baixados nesta sessão (sessionStorage), por página. */
export function useSavedContacts() {
  const snap = useSyncExternalStore(subscribe, snapshot, () => "");
  const saved = snap ? snap.split("|") : [];

  const mark = useCallback((page: string) => {
    try {
      sessionStorage.setItem(key(page), "1");
    } catch {
      // armazenamento indisponível: vale só nesta visita
    }
    listeners.forEach((l) => l());
  }, []);

  return { isSaved: (page: string) => saved.includes(page), mark };
}
