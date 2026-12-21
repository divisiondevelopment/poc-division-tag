"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { BippoMascot } from "@/components/brand/BippoMascot";
import { INTRO_KEY, INTRO_PHRASES } from "@/lib/intro";

/** Linha do tempo (ms) a partir do fim da entrada em CSS (300 ms): bips em 0 e 500, pausa, voo em 1200–1700. */
const BIP_AT = [0, 500] as const;
const SHAKE_MS = 120;
const FLIGHT_AT = 1200;
const FLIGHT_MS = 500;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
/** O slot de destino fica na capa (ProfileTop). */
const SLOT = "[data-intro-slot]";
const MASCOT_SIZE = 128;

// Tremor: 4 oscilações (translateX ±2 px, rotate ±3°) e volta ao neutro.
const SHAKE: Keyframe[] = [
  { transform: "none" },
  { transform: "translateX(2px) rotate(3deg)" },
  { transform: "translateX(-2px) rotate(-3deg)" },
  { transform: "translateX(2px) rotate(3deg)" },
  { transform: "translateX(-2px) rotate(-3deg)" },
  { transform: "none" },
];

// Arcos de vibração: 3 acima (∩) e 3 abaixo (∪, espelhados). Largura de 1,2x, 1,5x e 1,8x do mascote, 12 px entre eles.
const ARC_WIDTHS = [1.2, 1.5, 1.8].map((k) => k * MASCOT_SIZE);
const ARC_SAG = ARC_WIDTHS.map((w) => Math.round(w * 0.11)); // quanto as pontas descem em relação ao topo
const ARC_STEP = 12;
const ARC_STAGGER = 60; // de dentro para fora
const ARC_MS = 400;
const ARC_TRAVEL = 8;
const ARC_BOX_W = Math.ceil(ARC_WIDTHS[2]) + 4;
const ARC_BOX_H = ARC_SAG[0] + ARC_STEP * 2 + 4;

function arcPath(i: number, side: "top" | "bottom") {
  const cx = ARC_BOX_W / 2;
  const half = ARC_WIDTHS[i] / 2;
  const peak = ARC_BOX_H - 2 - ARC_SAG[0] - i * ARC_STEP; // topo do arco i (∩), de cima para baixo
  const end = peak + ARC_SAG[i];
  const control = peak - ARC_SAG[i];
  const y = (v: number) => (side === "top" ? v : ARC_BOX_H - v);
  return `M${cx - half} ${y(end)}Q${cx} ${y(control)} ${cx + half} ${y(end)}`;
}

function ArcGroup({ side }: { side: "top" | "bottom" }) {
  return (
    <svg
      data-intro-arcs={side}
      width={ARC_BOX_W}
      height={ARC_BOX_H}
      viewBox={`0 0 ${ARC_BOX_W} ${ARC_BOX_H}`}
      fill="none"
      strokeWidth="3"
      strokeLinecap="round"
      className={`intro-arc-color ${side === "top" ? "absolute bottom-full left-1/2 mb-3 -translate-x-1/2" : "shrink-0"}`}
    >
      {ARC_WIDTHS.map((_, i) => (
        <path key={i} opacity="0" d={arcPath(i, side)} />
      ))}
    </svg>
  );
}

/**
 * Entrada do mascote (2000 ms): overlay `bg` acima de tudo com o Bippo (128) no centro; entrada de 300 ms em CSS
 * (roda na primeira pintura), dois "bips" (tremor + arcos de vibração + o "bip" do pacote), pausa e voo FLIP de
 * 500 ms até o slot da capa. A frase sorteada (INTRO_PHRASES) entra em 300 ms (CSS) e some com o fade do overlay.
 * Só transform e opacity. O overlay vem no HTML do servidor; o script do <head> o esconde (data-intro="skip")
 * quando não deve rodar. Pointerdown, scroll ou tecla pulam: o mascote vai direto para o slot.
 */
export function MascotIntro({ firstName }: { firstName: string }) {
  const overlay = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const mascot = useRef<HTMLDivElement>(null);
  const shaker = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "run") return;

    const slot = document.querySelector(SLOT);
    const box = mascot.current;
    const shake = shaker.current;
    const fade = shade.current;
    const text = caption.current;
    const group = copy.current;
    const scene = overlay.current;
    if (!slot || !box || !shake || !fade || !text || !group || !scene || window.scrollY > 0) {
      root.dataset.intro = "done";
      return;
    }

    const animations: Animation[] = [];
    const timers: number[] = [];
    let ended = false;
    const events = ["pointerdown", "keydown", "scroll", "wheel", "touchmove"] as const;

    const stopListening = () =>
      events.forEach((name) => window.removeEventListener(name, skip, true));
    const stopAll = () => {
      stopListening();
      timers.forEach((id) => window.clearTimeout(id));
      animations.forEach((animation) => animation.cancel());
    };

    // Elementos fixos do perfil (barra flutuante etc.) ficam inertes durante a entrada; o CSS os esconde.
    const fixed = document.querySelectorAll<HTMLElement>("[data-intro-hide]");
    fixed.forEach((el) => (el.inert = true));

    // Slot visível, overlay escondido e elementos fixos de volta no mesmo quadro (um único atributo no <html>).
    // No fim natural eles aparecem com fade de 200 ms (data-intro-fade); ao pular, na hora.
    function finish(natural = false) {
      if (ended) return;
      ended = true;
      stopAll();
      fixed.forEach((el) => (el.inert = false));
      if (natural) {
        root.dataset.introFade = "";
        window.setTimeout(() => delete root.dataset.introFade, 250); // só para este fade; depois a barra volta ao próprio estilo
      }
      root.dataset.intro = "done";
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // armazenamento indisponível: roda de novo na próxima visita
      }
    }

    const skip = () => finish();
    events.forEach((name) =>
      window.addEventListener(name, skip, { capture: true, passive: true }),
    );

    function play() {
      if (ended || !slot || !box || !shake || !fade || !text || !group || !scene) return;

      // FLIP: medidas do voo, tiradas uma vez com o mascote parado.
      const from = box.getBoundingClientRect();
      const to = slot.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = to.width / from.width;

      for (const at of BIP_AT) {
        animations.push(
          shake.animate(SHAKE, { delay: at, duration: SHAKE_MS, easing: "linear" }),
        );
        // arcos: aparecem de dentro para fora (60 ms entre eles), afastam 8 px do mascote e somem em 400 ms
        for (const [side, dir] of [["top", -1], ["bottom", 1]] as const) {
          const paths = scene.querySelectorAll(`[data-intro-arcs="${side}"] path`);
          paths.forEach((path, i) => {
            animations.push(
              path.animate(
                [
                  { transform: "translateY(0)", opacity: 0 },
                  { transform: `translateY(${dir * ARC_TRAVEL * 0.15}px)`, opacity: 1, offset: 0.15 },
                  { transform: `translateY(${dir * ARC_TRAVEL}px)`, opacity: 0 },
                ],
                { delay: at + i * ARC_STAGGER, duration: ARC_MS, easing: "ease-out" },
              ),
            );
          });
        }
        // o "bip" do pacote (arcos NFC pulsando): o mesmo do clique
        timers.push(
          window.setTimeout(() => {
            if (!ended) svg.current?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          }, at),
        );
      }

      // o corpo troca da cor sobre o overlay claro (primary) para a cor sobre a capa (a do slot) durante o voo
      timers.push(
        window.setTimeout(() => {
          svg.current?.style.setProperty("--mascot-body", "var(--color-on-brand)");
          svg.current?.style.setProperty("--mascot-detail", "var(--color-on-brand-alt)");
        }, FLIGHT_AT),
      );

      const options = { delay: FLIGHT_AT, duration: FLIGHT_MS, easing: EASE, fill: "forwards" } as const;
      const flight = box.animate(
        [
          { transform: "translate(0px, 0px) scale(1)" },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        ],
        options,
      );
      const dissolve = fade.animate([{ opacity: 1 }, { opacity: 0 }], options);
      // texto e arcos de baixo não acompanham o voo: somem com o fade do overlay
      const caption = group.animate([{ opacity: 1 }, { opacity: 0 }], options);
      animations.push(flight, dissolve, caption);
      flight.onfinish = () => finish(true);
    }

    // Espera a entrada em CSS (300 ms) terminar, mesmo que a hidratação chegue depois dela.
    Promise.all(box.getAnimations().map((animation) => animation.finished))
      .then(play)
      .catch(() => {});

    return () => {
      ended = true;
      stopAll();
      fixed.forEach((el) => (el.inert = false));
    };
  }, []);

  return (
    <div
      ref={overlay}
      data-intro-overlay
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-100 items-center justify-center"
    >
      <div ref={shade} className="absolute inset-0 bg-bg">
        {/* brilho do canto inferior esquerdo (cor brand do perfil: brandColor ou o brand da paleta); filho do `shade`, então sai com o fade do overlay */}
        <div
          data-intro-glow
          className="absolute inset-0"
          style={{ "--intro-glow": "var(--color-brand)" } as CSSProperties}
        />
      </div>
      <div ref={mascot} data-intro-mascot className="relative flex will-change-transform">
        <div ref={shaker} className="flex">
          <BippoMascot size={MASCOT_SIZE} interactive tone="neutral" svgRef={svg} />
        </div>
      </div>
      {/* mesma caixa do mascote (128) para posicionar o resto sem acompanhar o voo: arcos de cima (∩) acima dele,
          texto 20 abaixo e arcos de baixo (∪) abaixo do texto */}
      <div className="absolute inset-x-0 top-1/2 -mt-16 flex flex-col items-center gap-5 px-screen">
        <div className="size-32" />
        <ArcGroup side="top" />
        <div ref={copy} className="flex flex-col items-center gap-3">
          <div ref={caption} className="grid justify-items-center text-center">
            {/* todas as frases empilhadas no mesmo lugar; o CSS mostra só a de html[data-intro-phrase] (sorteada no <head>) */}
            {INTRO_PHRASES.map((phrase, i) => (
              <p
                key={i}
                data-intro-text={i + 1}
                className="col-start-1 row-start-1 max-w-70 intro-text-color text-section text-balance"
              >
                {phrase.replace("{nome}", firstName)}
              </p>
            ))}
          </div>
          <ArcGroup side="bottom" />
        </div>
      </div>
    </div>
  );
}
