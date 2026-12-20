"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react";

type Tone = "success" | "error";

type ToastProps = {
  /** Sem mensagem, nada é renderizado. */
  message: string | null;
  tone?: Tone;
};

/** Aviso temporário: pílula primary com ícone de sucesso. Região "status" para leitores de tela. */
export function Toast({ message, tone = "success" }: ToastProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-[60] flex justify-center px-screen" role="status" aria-live="polite">
      {message && (
        <div className="flex h-14 animate-toast-in items-center gap-3 rounded-full bg-primary pl-4 pr-6 text-secondary font-semibold text-bg">
          {tone === "success" ? (
            <CheckCircleIcon size={24} weight="fill" aria-hidden="true" className="text-accent-on-dark" />
          ) : (
            <WarningCircleIcon size={24} weight="fill" aria-hidden="true" className="text-danger" />
          )}
          {message}
        </div>
      )}
    </div>
  );
}

/** Estado do toast: show("Contato salvo") exibe por 3 s; show("…", "error") usa o ícone de erro. */
export function useToast(duration = 3000) {
  const [message, setMessage] = useState<string | null>(null);
  const [tone, setTone] = useState<Tone>("success");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback(
    (text: string, next: Tone = "success") => {
      clearTimeout(timer.current);
      setTone(next);
      setMessage(text);
      timer.current = setTimeout(() => setMessage(null), duration);
    },
    [duration],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return { message, tone, show };
}
