"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowsLeftRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { UsersThreeIcon } from "@phosphor-icons/react/dist/ssr/UsersThree";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon-tile";
import { LinkRow } from "@/components/ui/link-row";
import { IconButton } from "@/components/ui/icon-button";
import { Toast, useToast } from "@/components/ui/toast";
import { ExchangeSheet } from "@/components/profile/exchange-sheet";
import {
  detectPlatform,
  SAVE_INSTRUCTION,
  useSavedContacts,
} from "@/lib/saved-contacts";
import { saveContact, saveContacts } from "@/components/profile/actions";
import { getInitials } from "@/components/profile/format";
import Link from "next/link";
import { EVENT_CARD_SECTIONS } from "@/lib/profile-sections";
import { ProfileSections } from "@/components/profile/profile-sections";
import { brandVars } from "@/lib/brand";
import type { UserProfile } from "@/types";
import type { CSSProperties } from "react";

type Props = {
  eventName: string;
  company: string;
  /** Na ordem de exibição: a pessoa escaneada primeiro. */
  team: UserProfile[];
  /** Mesmo índice de `team`: o /{username} de cada perfil completo. */
  usernames: string[];
  eventSlug: string;
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Modo Evento: perfil de quem foi escaneado e carrossel com o resto da equipe (DESIGN.md "Modo Evento"). */
export function EventView({
  eventName,
  company,
  team,
  usernames,
  eventSlug,
}: Props) {
  const [active, setActive] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [exchange, setExchange] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const toast = useToast();
  const savedContacts = useSavedContacts();
  const last = team.length - 1;
  // destino mais recente (teclas em sequência rápida não podem ler o estado antigo)
  const target = useRef(0);

  const goTo = useCallback(
    (i: number) => {
      target.current = Math.max(0, Math.min(last, i));
      const card = cards.current[target.current];
      const root = scroller.current;
      if (!card || !root) return;
      // rola só o carrossel (scrollIntoView também mexeria na rolagem vertical da página)
      root.scrollTo({
        left: card.offsetLeft + card.offsetWidth / 2 - root.clientWidth / 2,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [last],
  );

  // card visível (60%) = pessoa ativa
  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    // no lg vários cartões passam de 60%: vale o mais próximo do centro do carrossel
    const visible = new Set<HTMLElement>();
    const update = () => {
      const mid = root.scrollLeft + root.clientWidth / 2;
      let best: HTMLElement | null = null;
      for (const c of visible) {
        if (
          !best ||
          Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) <
            Math.abs(best.offsetLeft + best.offsetWidth / 2 - mid)
        )
          best = c;
      }
      if (best) {
        target.current = cards.current.indexOf(best);
        setActive(target.current);
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target as HTMLElement);
          else visible.delete(e.target as HTMLElement);
        }
        update();
      },
      { root, threshold: 0.6 },
    );
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    cards.current.forEach((c) => c && io.observe(c));
    return () => {
      io.disconnect();
      root.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [team.length]);

  // Modo Evento: o seletor de paleta (só em teste) se esconde (palette-switcher.tsx)
  useEffect(() => {
    document.documentElement.dataset.event = "";
    return () => {
      delete document.documentElement.dataset.event;
    };
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo(target.current + (e.key === "ArrowRight" ? 1 : -1));
  }

  const person = team[active];
  const firstName = person.name.split(" ")[0];
  const activePage = usernames[active];
  const activeSaved = savedContacts.isSaved(activePage);

  function handleSave() {
    saveContact(person);
    savedContacts.mark(activePage);
    toast.show(
      "Contato pronto para salvar",
      "success",
      SAVE_INSTRUCTION[detectPlatform()],
    );
  }

  return (
    <div
      className="min-h-dvh bg-surface font-sans text-primary"
      style={brandVars(person.brandColor) as CSSProperties | undefined}
    >
      <div className="mx-auto flex w-full max-w-[440px] flex-col px-6 pt-[calc(1rem+env(safe-area-inset-top))] lg:px-0">
        <button
          type="button"
          aria-label="Ver equipe"
          aria-haspopup="dialog"
          onClick={() => setSheet(true)}
          className="-mx-2 flex items-center rounded-tile px-2 py-1 text-left"
        >
          <span className="flex min-w-0 flex-col">
            <span className="flex items-center gap-1">
              <span className="truncate text-section">Equipe {company}</span>
              <CaretDownIcon
                size={20}
                aria-hidden="true"
                className="shrink-0 text-text-2"
              />
            </span>
            <span className="truncate text-secondary text-text-2">
              {eventName} · {active + 1} de {team.length}
            </span>
          </span>
        </button>

        {/* segmentos: barra de 4 dentro de um botão de 24 (área de toque); 6 + 10 de folga dão 16 e 20 de espaço visível */}
        <div className="mb-5 mt-4 flex gap-1">
          {team.map((m, i) => (
            <button
              key={m.id}
              type="button"
              aria-label={`Ir para ${m.name}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
              className={`touch-target-24 relative h-1.5 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none ${i === active ? "bg-qr-eye" : i < active ? "bg-[color-mix(in_oklab,var(--color-primary)_35%,transparent)]" : "bg-[color-mix(in_oklab,var(--color-primary)_14%,transparent)]"}`}
            />
          ))}
        </div>
      </div>

      <div className="relative">
        <div
          ref={scroller}
          role="region"
          aria-roledescription="carrossel"
          aria-label={`Equipe ${company}`}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="event-scroller flex snap-x snap-mandatory items-start gap-3 overflow-x-auto lg:gap-gutter px-6 pb-[calc(6rem+env(safe-area-inset-bottom))] [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          {team.map((m, i) => (
            <article
              key={m.id}
              ref={(el) => void (cards.current[i] = el)}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${team.length}: ${m.name}`}
              className="event-slide card-tactile flex w-full shrink-0 snap-center flex-col overflow-hidden rounded-hero bg-bg pb-8 lg:w-[440px]"
              style={brandVars(m.brandColor) as CSSProperties | undefined}
            >
              <ProfileSections profile={m} sections={EVENT_CARD_SECTIONS} />
              <div className="flex flex-col gap-2 px-screen pt-6 lg:px-6">
                <Button
                  variant="secondary"
                  icon={<ArrowsLeftRightIcon size={20} aria-hidden="true" />}
                  onClick={() => setExchange(true)}
                >
                  Trocar contato
                </Button>
                <Link
                  href={`/${usernames[i]}`}
                  className="inline-flex h-10 items-center gap-1 self-start text-secondary font-semibold text-primary"
                >
                  Ver perfil completo
                  <ArrowUpRightIcon size={20} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* lg: 16 do lado de fora do card ativo (coluna de 440 centralizada), na altura do centro da capa; o gap de 80 entre os
          cards deixa 44 + 16 + 20 de folga, então a seta nunca cobre um card. Sem destino, some. */}
        {active > 0 && (
          <IconButton
            label="Pessoa anterior"
            icon={<CaretLeftIcon size={24} aria-hidden="true" />}
            onClick={() => goTo(active - 1)}
            className="absolute left-[calc(50%-280px)] top-[58px] z-20 hidden lg:flex"
          />
        )}
        {active < last && (
          <IconButton
            label="Próxima pessoa"
            icon={<CaretRightIcon size={24} aria-hidden="true" />}
            onClick={() => goTo(active + 1)}
            className="absolute right-[calc(50%-280px)] top-[58px] z-20 hidden lg:flex"
          />
        )}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[440px] gap-2 px-screen pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <Button
          variant="brand"
          className="pointer-events-auto min-w-0 flex-1"
          icon={
            activeSaved ? (
              <CheckIcon size={20} aria-hidden="true" className="shrink-0" />
            ) : undefined
          }
          onClick={handleSave}
        >
          <span className="truncate">
            {activeSaved ? (
              <>
                {/* abaixo de 480 de tela cabe só "Salvo" (a barra é meio a meio) */}
                <span className="max-[479px]:hidden">Contato s</span>
                <span className="min-[480px]:hidden">S</span>alvo
              </>
            ) : (
              `Salvar ${firstName}`
            )}
          </span>
        </Button>
        <Button
          variant="light"
          icon={
            <UsersThreeIcon size={20} aria-hidden="true" className="shrink-0" />
          }
          className="pointer-events-auto min-w-0 flex-1"
          aria-label={`Salvar equipe (${team.length})`}
          onClick={() => {
            saveContacts(
              team,
              `Equipe_${company}_${eventName.replace(/\s+/g, "_")}.vcf`,
            );
            toast.show(`Equipe salva (${team.length})`);
          }}
        >
          {/* nunca quebra: abaixo de 480 de tela some o "Salvar" e ficam "Equipe" + contagem */}
          <span
            className="inline-flex items-center gap-1 whitespace-nowrap"
            aria-hidden="true"
          >
            <span>
              <span className="max-[479px]:hidden">Salvar e</span>
              <span className="min-[480px]:hidden">E</span>quipe
            </span>
            <span className="rounded-chip bg-surface-tint px-2 text-caption">
              {team.length}
            </span>
          </span>
        </Button>
      </div>
      <BottomSheet
        open={sheet}
        onClose={() => setSheet(false)}
        title={`Equipe ${company}`}
        description={`${eventName} · ${team.length} pessoas`}
      >
        <Card as="ul" className="divide-y divide-border overflow-hidden px-4">
          {team.map((m, i) => (
            <li key={m.id}>
              <LinkRow
                tile={
                  <IconTile src={m.avatar}>
                    <span
                      className="text-secondary font-semibold"
                      aria-hidden="true"
                    >
                      {getInitials(m.name)}
                    </span>
                  </IconTile>
                }
                label={m.name}
                detail={m.role}
                aria-current={i === active ? "true" : undefined}
                trailing={
                  i === active ? (
                    <CheckCircleIcon
                      size={24}
                      weight="fill"
                      aria-label="Pessoa ativa"
                      className="shrink-0 text-accent-text"
                    />
                  ) : (
                    <span className="size-6 shrink-0" aria-hidden="true" />
                  )
                }
                onClick={() => {
                  setSheet(false);
                  goTo(i);
                }}
              />
            </li>
          ))}
        </Card>
      </BottomSheet>
      <ExchangeSheet
        open={exchange}
        onClose={() => setExchange(false)}
        recipient={{ name: person.name, page: activePage }}
        team={{
          members: team.map((m, i) => ({ name: m.name, page: usernames[i] })),
        }}
        eventSlug={eventSlug}
        saved={activeSaved}
        onSave={handleSave}
      />
      <Toast message={toast.message} detail={toast.detail} tone={toast.tone} />
    </div>
  );
}
