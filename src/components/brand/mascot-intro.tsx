"use client";

import { useEffect, useRef } from "react";
import { BippoMascot } from "@/components/brand/BippoMascot";
import { INTRO_KEY } from "@/lib/intro";

const FLIGHT_MS = 400;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
/** O slot de destino fica na capa (ProfileTop). */
const SLOT = "[data-intro-slot]";

/**
 * Entrada do mascote: overlay `bg` com o Bippo no centro (a entrada de 250 ms é CSS, roda na primeira pintura),
 * "bip" ao fim da entrada e voo FLIP até o slot da capa em 400 ms (só transform e opacity).
 * O overlay vem no HTML do servidor; o script do <head> o esconde (data-intro="skip") quando não deve rodar.
 * Pointerdown, scroll ou tecla pulam: o mascote vai direto para o slot.
 */
export function MascotIntro() {
  const shade = useRef<HTMLDivElement>(null);
  const mascot = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "run") return;

    const slot = document.querySelector(SLOT);
    const box = mascot.current;
    const fade = shade.current;
    if (!slot || !box || !fade || window.scrollY > 0) {
      root.dataset.intro = "done";
      return;
    }

    let animations: Animation[] = [];
    let ended = false;
    const events = ["pointerdown", "keydown", "scroll", "wheel", "touchmove"] as const;

    const stopListening = () =>
      events.forEach((name) => window.removeEventListener(name, finish, true));

    // Slot visível e overlay escondido no mesmo quadro (um único atributo no <html>).
    function finish() {
      if (ended) return;
      ended = true;
      stopListening();
      animations.forEach((animation) => animation.cancel());
      root.dataset.intro = "done";
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // armazenamento indisponível: roda de novo na próxima visita
      }
    }

    events.forEach((name) =>
      window.addEventListener(name, finish, { capture: true, passive: true }),
    );

    function fly() {
      if (ended || !slot || !box || !fade) return;
      svg.current?.dispatchEvent(new MouseEvent("click", { bubbles: true })); // o "bip"
      const from = box.getBoundingClientRect();
      const to = slot.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = to.width / from.width;
      const options = { duration: FLIGHT_MS, easing: EASE, fill: "forwards" } as const;
      const flight = box.animate(
        [
          { transform: "translate(0px, 0px) scale(1)" },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        ],
        options,
      );
      const dissolve = fade.animate([{ opacity: 1 }, { opacity: 0 }], options);
      animations = [flight, dissolve];
      flight.onfinish = finish;
    }

    // Espera a entrada em CSS (250 ms) terminar, mesmo que a hidratação chegue depois dela.
    Promise.all(box.getAnimations().map((animation) => animation.finished))
      .then(fly)
      .catch(() => {});

    return () => {
      ended = true;
      stopListening();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div
      data-intro-overlay
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 items-center justify-center"
    >
      <div ref={shade} className="absolute inset-0 bg-bg" />
      <div ref={mascot} data-intro-mascot className="relative flex will-change-transform">
        <BippoMascot size={96} interactive svgRef={svg} />
      </div>
    </div>
  );
}
