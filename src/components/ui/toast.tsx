"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { Portal } from "@/components/ui/portal";

type Tone = "success" | "error";

type ToastProps = {
  /** Sem mensagem, nada é renderizado. */
  message: string | null;
  /** Segunda linha (instrução), menor. */
  detail?: string | null;
  tone?: Tone;
};

/**
 * Aviso temporário: pílula primary com ícone de sucesso. Região "status" para leitores de tela.
 * Em portal no body, acima dos sheets (z 90 > 80) e fora do inert que eles aplicam na página: o aviso de
 * "Contato pronto para salvar" pode nascer de um botão dentro do sheet.
 */
export function Toast({ message, detail, tone = "success" }: ToastProps) {
  return (
    <Portal>
    <div data-overlay data-intro-hide className="pointer-events-none fixed inset-x-0 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-[90] flex justify-center px-screen" role="status" aria-live="polite">
      {message && (
        <div className="flex min-h-14 max-w-full animate-toast-in items-center gap-3 rounded-full bg-primary py-2 pl-4 pr-6 text-bg">
          {tone === "success" ? (
            <CheckCircleIcon size={24} weight="fill" aria-hidden="true" className="text-accent-on-dark" />
          ) : (
            <WarningCircleIcon size={24} weight="fill" aria-hidden="true" className="text-danger" />
          )}
          <span className="flex min-w-0 flex-col">
            <span className="text-secondary font-semibold">{message}</span>
            {detail && <span className="text-caption opacity-80">{detail}</span>}
          </span>
        </div>
      )}
    </div>
    </Portal>
  );
}

/** Estado do toast: show("Contato salvo") exibe por 3 s; show("…", "error") usa o ícone de erro. */
export function useToast(duration = 3000) {
  const [message, setMessage] = useState<string | null>(null);
  const [tone, setTone] = useState<Tone>("success");
  const [detail, setDetail] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback(
    (text: string, next: Tone = "success", more?: string) => {
      clearTimeout(timer.current);
      setTone(next);
      setDetail(more ?? null);
      setMessage(text);
      // com instrução, fica mais tempo na tela
      timer.current = setTimeout(() => setMessage(null), more ? duration + 2000 : duration);
    },
    [duration],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return { message, detail, tone, show };
}
