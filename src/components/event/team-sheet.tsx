"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon-tile";
import { LinkRow } from "@/components/ui/link-row";
import { getInitials } from "@/components/profile/format";
import type { UserProfile } from "@/types";

type Props = {
  open: boolean;
  onClose: () => void;
  company: string;
  eventName: string;
  team: UserProfile[];
  active: number;
  /** Tocar numa linha: o pai fecha o sheet e rola até o card. */
  onPick: (index: number) => void;
};

/** Sheet com a lista da equipe (padrão do grupo de Links). Carregado sob demanda pelo Modo Evento. */
export function TeamSheet({ open, onClose, company, eventName, team, active, onPick }: Props) {
  return (
    <BottomSheet open={open} onClose={onClose} title={`Equipe ${company}`} description={`${eventName} · ${team.length} pessoas`}>
      <Card as="ul" className="divide-y divide-border overflow-hidden px-4">
        {team.map((m, i) => (
          <li key={m.id}>
            <LinkRow
              tile={
                <IconTile src={m.avatar}>
                  <span className="text-secondary font-semibold" aria-hidden="true">
                    {getInitials(m.name)}
                  </span>
                </IconTile>
              }
              label={m.name}
              detail={m.role}
              aria-current={i === active ? "true" : undefined}
              trailing={
                i === active ? (
                  <CheckCircleIcon size={24} weight="fill" aria-label="Pessoa ativa" className="shrink-0 text-accent-text" />
                ) : (
                  <span className="size-6 shrink-0" aria-hidden="true" />
                )
              }
              onClick={() => onPick(i)}
            />
          </li>
        ))}
      </Card>
    </BottomSheet>
  );
}
