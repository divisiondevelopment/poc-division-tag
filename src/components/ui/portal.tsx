"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const noop = () => () => {};

/**
 * Renderiza no fim do `<body>`, fora de qualquer stacking context da página (sheets, scrim, toast).
 * No servidor e na hidratação não renderiza nada. O filho direto deve levar `data-overlay`: o BottomSheet
 * deixa inerte tudo do body enquanto está aberto, menos esses elementos.
 */
export function Portal({ children }: { children: ReactNode }) {
  const client = useSyncExternalStore(noop, () => true, () => false);
  return client ? createPortal(children, document.body) : null;
}
