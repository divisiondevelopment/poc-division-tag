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
import { IdentificationCardIcon, QrCodeIcon } from "@phosphor-icons/react";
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

// v2: profundidade derivada da velocidade angular (não altera a física acima)
const MAX_YAW = 6; // ° de rotateY
const YAW_GAIN = 0.04; // ° de yaw por °/s
const SHEEN_REST = 0.35; // intensidade do reflexo em repouso (relativa à v1)
const SHEEN_FULL_AT = 200; // °/s para intensidade total
const SHADOW_DRIFT = 1.15; // a sombra gira 15% além do crachá → desloca-se mais na horizontal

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

  // ── Profundidade (v2): tudo derivado da velocidade angular, volta a 0 em repouso ──
  const swingVelocity = useVelocity(rotate);
  const flipVelocity = useVelocity(flipY);
  const yawTarget = useTransform(swingVelocity, (v) =>
    reduceRef.current ? 0 : clamp(-v * YAW_GAIN, -MAX_YAW, MAX_YAW),
  );
  const yaw = useSpring(yawTarget, { stiffness: 260, damping: 28 });
  const flipperRotateY = useTransform(() => flipY.get() + yaw.get());

  const sheenTarget = useTransform(() => {
    const speed = Math.abs(swingVelocity.get()) + Math.abs(flipVelocity.get()) * 0.5;
    return SHEEN_REST + (1 - SHEEN_REST) * clamp(speed / SHEEN_FULL_AT, 0, 1);
  });
  const sheenOpacity = useSpring(sheenTarget, { stiffness: 200, damping: 30 });

  // Sombra projetada: gira em torno do mesmo pivô com ganho > 1, o que a desloca
  // horizontalmente além do crachá conforme o ângulo (luz frontal-superior).
  const shadowRotate = useTransform(rotate, (r) => r * SHADOW_DRIFT);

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

  // O chip abaixo do crachá fica fora das faces (que alternam `inert`), então
  // mantém o foco depois do flip; o rótulo muda e é anunciado via aria-live.
  function toggleFlip() {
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
              <m.div className={styles.flipper} style={{ rotateY: flipperRotateY }}>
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
                  <m.div className={styles.sheen} style={{ x: sheenX, opacity: sheenOpacity }} />
                  <div className={`${styles.content} ${styles.frontContent}`}>
                    {avatar && (
                      <Image
                        src={avatar}
                        alt={name}
                        width={88}
                        height={88}
                        priority
                        draggable={false}
                        className={styles.avatar}
                      />
                    )}
                    <div className={styles.identity}>
                      <h1 className={styles.name}>{name}</h1>
                      <p className={styles.meta}>
                        {role}
                        {role && <br />}
                        {company}
                      </p>
                    </div>
                    <Wordmark />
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
                  <m.div className={styles.sheen} style={{ x: sheenX, opacity: sheenOpacity }} />
                  <div className={`${styles.content} ${styles.backContent}`}>
                    <div className={styles.qrFrame}>
                      <QRCodeSVG value={qrUrl} size={200} bgColor="#FFFFFF" fgColor={QR_FG} level="M" />
                    </div>
                    <p className={styles.caption}>Aponte a câmera para salvar meu contato</p>
                    <Wordmark />
                  </div>
                </m.section>
              </m.div>
            </div>
          </m.div>

          {/* Sombra projetada (fora do grupo que balança: só desliza e acompanha o ângulo) */}
          <m.div
            className={styles.dropShadow}
            style={{ rotate: shadowRotate }}
            aria-hidden="true"
          />
        </div>

        {/* Dica + chip numa linha. A dica recolhe após o primeiro flip (resposta a input,
            fora do cálculo de CLS); o chip permanece e guarda o foco. */}
        <div className={styles.controls}>
          <div className={styles.hintSlot} data-hidden={hintSeen || undefined} aria-hidden={hintSeen}>
            <div className={styles.hintClip}>
              <p className={styles.hint}>Toque no crachá para ver o QR</p>
            </div>
          </div>
          <button type="button" className={styles.chip} onClick={toggleFlip}>
            {flipped ? (
              <IdentificationCardIcon size={18} weight="regular" aria-hidden="true" />
            ) : (
              <QrCodeIcon size={18} weight="regular" aria-hidden="true" />
            )}
            <span aria-live="polite">{flipped ? "Ver frente" : "Ver QR"}</span>
          </button>
        </div>
      </main>
    </LazyMotion>
  );
}

/* ── SVGs ── */

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

function Wordmark() {
  return (
    <div className={styles.wordmark} aria-label="Division">
      DIVISION
    </div>
  );
}

function Strap() {
  const id = safeId(useId());
  return (
    <svg width="36" height="720" viewBox="0 0 36 720">
      <defs>
        <pattern id={`${id}t`} width="36" height="124" patternUnits="userSpaceOnUse">
          <text
            transform="translate(13.4 10) rotate(90)"
            fontSize="13"
            fontWeight="600"
            letterSpacing="3.2"
            fill="#FFFFFF"
            fillOpacity="0.8"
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
      <rect width="36" height="720" fill="#0A1730" />
      <rect width="36" height="720" fill={`url(#${id}t)`} />
      <rect width="36" height="720" fill={`url(#${id}g)`} />
      <rect x="2.5" width="1" height="720" fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="32.5" width="1" height="720" fill="#FFFFFF" fillOpacity="0.1" />
      {/* ponteira metálica que prende no mosquetão */}
      <rect x="1" y="700" width="34" height="20" rx="4" fill={`url(#${id}c)`} />
      <rect x="1" y="706" width="34" height="1.2" fill="#000" fillOpacity="0.18" />
    </svg>
  );
}

function Carabiner() {
  const id = safeId(useId());
  // Mesmo desenho da v1 (viewBox 34×74), renderizado 1,29× maior via CSS.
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
  // Grid reto de "D" a 14%; a máscara em degradê (CSS) some até ~55% da altura.
  return (
    <svg className={styles.pattern} width="100%" height="100%" aria-hidden="true">
      <defs>
        {/* x=50% + translate(-30): uma coluna de "D" centrada no crachá, cortes simétricos nas bordas */}
        <pattern
          id={`${id}d`}
          x="50%"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(-30 0)"
        >
          <text
            x="30"
            y="47"
            textAnchor="middle"
            fontSize="48"
            fontWeight="600"
            fill="#FFFFFF"
            fillOpacity="0.14"
          >
            D
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}d)`} />
    </svg>
  );
}
