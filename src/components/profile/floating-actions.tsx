import type { ReactNode } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { Button } from "@/components/ui/button";

type Props = {
  saveIcon: ReactNode;
  exchangeIcon: ReactNode;
  onSave: () => void;
  onExchange: () => void;
  /** Contato já baixado nesta sessão: "Contato salvo" com Check (continua clicável, baixa de novo). */
  saved?: boolean;
};

/**
 * Barra de ações fixa no rodapé, sempre visível e sem fundo. É o único lugar de "Salvar contato" e "Trocar".
 * Espelha as colunas da página (coluna do perfil de 440 + espaço do painel do QR) para ficar na largura do cartão no lg.
 * O contêiner não captura cliques: só os botões.
 */
export function FloatingActions({ saveIcon, exchangeIcon, onSave, onExchange, saved = false }: Props) {
  return (
    <div data-intro-hide className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto flex [view-transition-name:floating-actions] max-w-[960px] animate-bar-in justify-center gap-10 motion-reduce:animate-fade-in lg:px-6">
      <div className="flex w-full max-w-[440px] min-w-0 gap-2 px-screen pb-[calc(1rem+env(safe-area-inset-bottom))] lg:px-6">
        <Button variant="brand" icon={saved ? <CheckIcon size={20} aria-hidden="true" /> : saveIcon} onClick={onSave} className="pointer-events-auto flex-[2]">
          {saved ? "Contato salvo" : "Salvar contato"}
        </Button>
        <Button variant="light" icon={exchangeIcon} onClick={onExchange} className="pointer-events-auto flex-1">
          Trocar
        </Button>
      </div>
      <div className="hidden w-[440px] shrink-0 lg:block" aria-hidden="true" />
    </div>
  );
}
