"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import {
  animate,
  domAnimation,
  LazyMotion,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowCounterClockwiseIcon, QrCodeIcon } from "@phosphor-icons/react";
import { QRCodeSVG } from "qrcode.react";
import styles from "./badge.module.css";

type Props = {
  name: string;
  role: string;
  company: string;
  avatar?: string;
  qrUrl: string;
};

// Mola do pêndulo: subamortecida (ζ ≈ 0,32), assenta em ~1,2 s.
const SWING = { type: "spring", stiffness: 120, damping: 7, mass: 1 } as const;
// Sem oscilação (prefers-reduced-motion): criticamente amortecida.
const CALM = { type: "spring", stiffness: 300, damping: 40, mass: 1 } as const;
const INTRO_VELOCITY = 140; // °/s → pico teórico de ~8,4° em ~120 ms
const INTRO_DELAY = 250; // ms
const TAP_SLOP = 6; // px antes de considerar arraste
const MAX_ANGLE = 38; // °
const SCROLL_GAIN = 0.004; // ° por px/s
const MAX_SCROLL_TILT = 7; // °

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const QR_FG = "#0A1730";

export function BadgeScene({ name, role, company, avatar, qrUrl }: Props) {
  const reduce = useReducedMotion();
  const reduceRef = useRef(reduce);
  useEffect(() => {
    reduceRef.current = reduce;
  }, [reduce]);

  const [flipped, setFlipped] = useState(false);
  const [hintSeen, setHintSeen] = useState(false);

  // ── Ângulo do pêndulo (arraste + entrada) ──
  const angle = useMotionValue(0);
  const anim = useRef<ReturnType<typeof animate> | null>(null);

  // ── Oscilação pelo scroll ──
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const tiltTarget = useTransform(scrollVelocity, (v) =>
    reduceRef.current ? 0 : clamp(v * SCROLL_GAIN, -MAX_SCROLL_TILT, MAX_SCROLL_TILT),
  );
  const tilt = useSpring(tiltTarget, { stiffness: 90, damping: 9 });

  const rotate = useTransform(() => angle.get() + tilt.get());
  const strapRotate = useTransform(rotate, (r) => r * 0.12);

  // ── Flip ──
  const flipY = useSpring(0, { stiffness: 200, damping: 22 });
  useEffect(() => {
    flipY.set(flipped && !reduce ? 180 : 0);
  }, [flipped, reduce, flipY]);

  // Reflexo: desliza com a rotação e varre durante o flip.
  const sheenX = useTransform(() => {
    const sweep = Math.sin((flipY.get() * Math.PI) / 180) * 40;
    return `${clamp(rotate.get() * 1.2 + sweep, -40, 40)}%`;
  });

  // ── Arraste / toque ──
  const pivotRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x0: number; a0: number; L: number; moved: boolean } | null>(null);

  // ── Swing de entrada ──
  const introDone = useRef(false);
  useEffect(() => {
    if (reduce !== false || introDone.current) return;
    // Começa depois da hidratação/decodificação de imagem, senão os primeiros
    // frames (onde fica o pico de ~8°) são perdidos.
    const t = window.setTimeout(() => {
      introDone.current = true;
      if (drag.current) return;
      anim.current = animate(angle, 0, { ...SWING, velocity: INTRO_VELOCITY });
    }, INTRO_DELAY);
    return () => window.clearTimeout(t);
  }, [reduce, angle]);

  // Ao virar pelo botão, o foco passa para o botão da outra face (a de origem fica inert).
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (flipped ? backButton : frontButton).current?.focus({ preventScroll: true });
  }, [flipped]);

  function toggleFlip(fromButton = false) {
    moveFocus.current = fromButton;
    setFlipped((f) => !f);
    setHintSeen(true);
  }

  function release() {
    anim.current = animate(
      angle,
      0,
      reduceRef.current ? CALM : { ...SWING, velocity: angle.getVelocity() },
    );
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const top = pivotRef.current?.getBoundingClientRect().top ?? 0;
    drag.current = {
      id: e.pointerId,
      x0: e.clientX,
      a0: angle.get(),
      L: Math.max(80, e.clientY - top),
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.moved) {
      if (Math.abs(dx) < TAP_SLOP) return;
      d.moved = true;
      anim.current?.stop();
    }
    // Pivô no mosquetão: o ponto agarrado acompanha o dedo na horizontal.
    const a = d.a0 - (Math.atan2(dx, d.L) * 180) / Math.PI;
    angle.set(clamp(a, -MAX_ANGLE, MAX_ANGLE));
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved) release();
    else toggleFlip();
  }

  function onPointerCancel(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved) release();
  }

  const fade = { duration: 0.2, ease: "easeOut" } as const;

  return (
    <LazyMotion features={domAnimation} strict>
      <main className={styles.hero}>
        <div ref={pivotRef} className={styles.pivot}>
          <m.div className={styles.strap} style={{ rotate: strapRotate }} aria-hidden="true">
            <Strap />
          </m.div>

          <m.div
            className={styles.swing}
            style={{ rotate }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            <Carabiner />

            <div className={styles.stage}>
              <div className={styles.shadow} />
              <m.div className={styles.flipper} style={{ rotateY: flipY }}>
                {/* Frente */}
                <m.section
                  className={`${styles.face} ${styles.front}`}
                  aria-label={`Crachá de ${name}`}
                  aria-hidden={flipped}
                  inert={flipped}
                  initial={false}
                  animate={{ opacity: reduce && flipped ? 0 : 1 }}
                  transition={fade}
                >
                  <MonogramPattern />
                  <m.div className={styles.sheen} style={{ x: sheenX }} />
                  <button
                    type="button"
                    className={styles.iconButton}
                    ref={frontButton}
                    aria-label="Mostrar QR code"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => toggleFlip(true)}
                  >
                    <QrCodeIcon size={20} weight="regular" />
                  </button>
                  <div className={styles.content}>
                    {avatar && (
                      <Image
                        src={avatar}
                        alt={name}
                        width={96}
                        height={96}
                        priority
                        draggable={false}
                        className={styles.avatar}
                      />
                    )}
                    <h1 className={styles.name}>{name}</h1>
                    <p className={styles.meta}>
                      {role}
                      {role && <br />}
                      {company}
                    </p>
                    <div className={styles.wordmark}>Division Tag</div>
                  </div>
                </m.section>

                {/* Verso */}
                <m.section
                  className={`${styles.face} ${styles.back} ${reduce ? "" : styles.back3d}`}
                  aria-label="QR code do contato"
                  aria-hidden={!flipped}
                  inert={!flipped}
                  initial={false}
                  animate={{ opacity: reduce && !flipped ? 0 : 1 }}
                  transition={fade}
                >
                  <MonogramPattern />
                  <m.div className={styles.sheen} style={{ x: sheenX }} />
                  <button
                    type="button"
                    className={styles.iconButton}
                    ref={backButton}
                    aria-label="Voltar para a frente do crachá"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => toggleFlip(true)}
                  >
                    <ArrowCounterClockwiseIcon size={20} weight="regular" />
                  </button>
                  <div className={styles.content}>
                    <div className={styles.qrFrame}>
                      <QRCodeSVG value={qrUrl} size={200} bgColor="#FFFFFF" fgColor={QR_FG} level="M" />
                    </div>
                    <p className={styles.caption}>Aponte a câmera para salvar meu contato</p>
                    <div className={styles.wordmark}>Division Tag</div>
                  </div>
                </m.section>
              </m.div>
            </div>
          </m.div>
        </div>

        {/* Espaço reservado: só a opacidade muda, sem layout shift */}
        <m.p
          className={styles.hint}
          initial={false}
          animate={{ opacity: hintSeen ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          aria-hidden={hintSeen}
        >
          Toque no crachá para ver o QR
        </m.p>
      </main>
    </LazyMotion>
  );
}

/* ── SVGs ── */

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

function Strap() {
  const id = safeId(useId());
  return (
    <svg width="28" height="640" viewBox="0 0 28 640">
      <defs>
        <pattern id={`${id}t`} width="28" height="92" patternUnits="userSpaceOnUse">
          <text
            transform="translate(10.5 8) rotate(90)"
            fontSize="10"
            fontWeight="600"
            letterSpacing="2.6"
            fill="#FFFFFF"
            fillOpacity="0.6"
          >
            DIVISION
          </text>
        </pattern>
        <linearGradient id={`${id}c`} x1="0" x2="1">
          <stop offset="0" stopColor="#6E7A8E" />
          <stop offset="0.35" stopColor="#F4F6F9" />
          <stop offset="0.7" stopColor="#AEB8C8" />
          <stop offset="1" stopColor="#6E7A8E" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="28" height="640" fill="#0A1730" />
      <rect width="28" height="640" fill={`url(#${id}t)`} />
      <rect width="28" height="640" fill={`url(#${id}g)`} />
      <rect x="2" width="1" height="640" fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="25" width="1" height="640" fill="#FFFFFF" fillOpacity="0.1" />
      {/* ponteira metálica que prende no mosquetão */}
      <rect x="1" y="624" width="26" height="16" rx="3" fill={`url(#${id}c)`} />
      <rect x="1" y="629" width="26" height="1" fill="#000" fillOpacity="0.18" />
    </svg>
  );
}

function Carabiner() {
  const id = safeId(useId());
  return (
    <svg className={styles.carabiner} viewBox="0 0 34 74" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F6F9" />
          <stop offset="0.45" stopColor="#9AA6B8" />
          <stop offset="0.7" stopColor="#E6EBF2" />
          <stop offset="1" stopColor="#6E7A8E" />
        </linearGradient>
      </defs>
      {/* corpo em D */}
      <rect x="4" y="4" width="26" height="63" rx="13" fill="none" stroke={`url(#${id}m)`} strokeWidth="5" />
      {/* trava (gate) */}
      <line x1="25" y1="18" x2="25" y2="46" stroke="#5B6678" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="25" cy="47.5" r="2" fill="#C9D1DD" />
    </svg>
  );
}

function MonogramPattern() {
  const id = safeId(useId());
  return (
    <svg className={styles.pattern} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern
          id={`${id}d`}
          width="46"
          height="46"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-14)"
        >
          <text x="12" y="33" fontSize="30" fontWeight="600" fill="#FFFFFF" fillOpacity="0.12">
            D
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}d)`} />
    </svg>
  );
}
