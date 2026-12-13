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
import { ContactlessPaymentIcon, IdentificationCardIcon, QrCodeIcon } from "@phosphor-icons/react";
import { QRCodeSVG } from "qrcode.react";
import styles from "./badge.module.css";

type Props = {
  name: string;
  role: string;
  company: string;
  avatar?: string;
  qrUrl: string;
  className?: string;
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
// v3: selo holográfico (só transform/opacity → compositor)
const SEAL_REST = 0.4;
const SEAL_SPIN = 6; // ° do gradiente por ° de rotação do crachá
const SEAL_YAW_SPIN = 18; // ° do gradiente por ° de yaw
const SEAL_SHIFT = 1.6; // px de deslocamento por ° de yaw
const SHADOW_DRIFT = 1.15; // a sombra gira 15% além do crachá → desloca-se mais na horizontal

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const QR_FG = "#0A1730";

export function BadgeScene({ name, role, company, avatar, qrUrl, className }: Props) {
  const reduce = useReducedMotion();
  const reduceRef = useRef(reduce);
  useEffect(() => {
    reduceRef.current = reduce;
  }, [reduce]);

  const [flipped, setFlipped] = useState(false);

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

  // Selo holográfico: o gradiente cônico gira/desliza com a rotação e o yaw; a opacidade
  // sobe com a velocidade. Estático em reduced motion.
  const sealRotate = useTransform(() =>
    reduceRef.current ? 0 : rotate.get() * SEAL_SPIN + yaw.get() * SEAL_YAW_SPIN,
  );
  const sealX = useTransform(() => (reduceRef.current ? 0 : yaw.get() * SEAL_SHIFT));
  const sealOpacity = useTransform(() =>
    reduceRef.current
      ? SEAL_REST
      : SEAL_REST + (0.9 - SEAL_REST) * clamp(Math.abs(swingVelocity.get()) / SHEEN_FULL_AT, 0, 1),
  );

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
      <div className={`${styles.scene} ${className ?? ""}`}>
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
            <Clasp />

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
                  <div className={styles.grain} />
                  <m.div className={styles.sheen} style={{ x: sheenX, opacity: sheenOpacity }} />
                  <div className={`${styles.content} ${styles.frontContent}`}>
                    <p className={styles.eyebrow} aria-hidden="true">
                      Division
                    </p>

                    {/* Foto 96 à esquerda; selo holográfico alinhado ao topo da foto, à direita */}
                    <div className={styles.topRow}>
                      <div className={styles.photo}>
                        {avatar && (
                          <Image
                            src={avatar}
                            alt={name}
                            width={96}
                            height={96}
                            priority
                            draggable={false}
                            className={styles.photoImg}
                          />
                        )}
                      </div>
                      <m.div className={styles.seal} style={{ opacity: sealOpacity }} aria-hidden="true">
                        <m.div className={styles.sealFoil} style={{ rotate: sealRotate, x: sealX }} />
                      </m.div>
                    </div>

                    {/* Nome e campos ancorados acima do rodapé; a sobra fica entre a foto e o nome */}
                    <h1 className={styles.name}>{name}</h1>

                    <dl className={`${styles.fields} ${role ? "" : styles.fieldsSingle}`}>
                      {role && (
                        <div>
                          <dt className={styles.label}>Cargo</dt>
                          <dd className={styles.value}>{role}</dd>
                        </div>
                      )}
                      <div>
                        <dt className={styles.label}>Empresa</dt>
                        <dd className={styles.value}>{company}</dd>
                      </div>
                    </dl>

                    <BadgeFooter />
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
                  <div className={styles.grain} />
                  <m.div className={styles.sheen} style={{ x: sheenX, opacity: sheenOpacity }} />
                  <div className={`${styles.content} ${styles.backContent}`}>
                    <div className={styles.qrBlock}>
                      <div className={styles.qrFrame}>
                        <QRCodeSVG value={qrUrl} size={200} bgColor="#FFFFFF" fgColor={QR_FG} level="M" />
                      </div>
                      <p className={styles.caption}>Aponte a câmera para salvar meu contato</p>
                    </div>
                    <BadgeFooter />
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

        <div className={styles.controls}>
          <button type="button" className={styles.chip} onClick={toggleFlip}>
            {flipped ? (
              <IdentificationCardIcon size={18} weight="regular" aria-hidden="true" />
            ) : (
              <QrCodeIcon size={18} weight="regular" aria-hidden="true" />
            )}
            <span aria-live="polite">{flipped ? "Ver frente" : "Ver QR"}</span>
          </button>
        </div>
      </div>
    </LazyMotion>
  );
}

/* ── SVGs ── */

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

function BadgeFooter() {
  return (
    <div className={styles.footer}>
      <span className={styles.footerMark}>Division Tag</span>
      <ContactlessPaymentIcon size={16} weight="regular" aria-hidden="true" className={styles.footerIcon} />
    </div>
  );
}

// Cada "DIVISION" é ancorado pelo fim (textAnchor="end" no eixo girado): o primeiro
// termina 6px acima da ponteira e os demais sobem a cada STRAP_PITCH, então a palavra
// mais próxima do mosquetão aparece sempre inteira, qualquer que seja o comprimento visível.
const STRAP_H = 720;
const CRIMP_Y = STRAP_H - 20;
const STRAP_PITCH = 124;

function Strap() {
  const id = safeId(useId());
  const anchors = Array.from({ length: 6 }, (_, k) => CRIMP_Y - 6 - k * STRAP_PITCH);
  return (
    <svg width="36" height={STRAP_H} viewBox={`0 0 36 ${STRAP_H}`}>
      <defs>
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
      <rect width="36" height={STRAP_H} fill="#0A1730" />
      {anchors.map((y) => (
        <text
          key={y}
          transform={`translate(13.4 ${y}) rotate(90)`}
          textAnchor="end"
          fontSize="13"
          fontWeight="600"
          letterSpacing="3.2"
          fill="#FFFFFF"
          fillOpacity="0.8"
        >
          DIVISION
        </text>
      ))}
      <rect width="36" height={STRAP_H} fill={`url(#${id}g)`} />
      <rect x="2.5" width="1" height={STRAP_H} fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="32.5" width="1" height={STRAP_H} fill="#FFFFFF" fillOpacity="0.1" />
      {/* ponteira metálica */}
      <rect x="1" y={CRIMP_Y} width="34" height="20" rx="4" fill={`url(#${id}c)`} />
      <rect x="1" y={CRIMP_Y + 6} width="34" height="1.2" fill="#000" fillOpacity="0.18" />
    </svg>
  );
}

// Argola em D (presa à ponteira) → giratório → lobster clasp → argola que passa pelo furo.
// viewBox 44×95 em px reais; o topo do crachá fica em y=66 e o furo em y=80–92, então a
// barra inferior da argola (y≈90) aparece só através do furo.
function Clasp() {
  const id = safeId(useId());
  const metal = `url(#${id}m)`;
  return (
    <svg className={styles.clasp} viewBox="0 0 44 95" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F6F9" />
          <stop offset="0.45" stopColor="#9AA6B8" />
          <stop offset="0.7" stopColor="#E6EBF2" />
          <stop offset="1" stopColor="#6E7A8E" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor="#8D98AA" />
          <stop offset="0.4" stopColor="#F4F6F9" />
          <stop offset="0.75" stopColor="#B9C2D0" />
          <stop offset="1" stopColor="#6E7A8E" />
        </linearGradient>
      </defs>
      {/* argola em D: barra reta em cima (sob a ponteira), curva embaixo */}
      <path d="M9 6 H35 V10 A13 11 0 0 1 9 10 Z" fill="none" stroke={metal} strokeWidth="3.2" strokeLinejoin="round" />
      {/* giratório */}
      <rect x="19" y="19.5" width="6" height="7" rx="2" fill={`url(#${id}b)`} />
      {/* corpo do lobster clasp (gota) */}
      <path
        d="M22 26 C30.5 26 33.5 37 33.5 46 C33.5 56 29 63 22 63 C15 63 10.5 56 10.5 46 C10.5 37 13.5 26 22 26 Z"
        fill={`url(#${id}b)`}
      />
      {/* abertura interna + gatilho */}
      <path d="M22 33 C26.5 33 28 39 28 45 C28 51 25.8 56 22 56" fill="none" stroke="#5B6678" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="27.5" y="38" width="4.5" height="8" rx="1.6" fill="#C9D1DD" stroke="#6E7A8E" strokeWidth="0.8" />
      {/* argola inferior: a barra de baixo passa pelo furo */}
      <rect x="13" y="61" width="18" height="29" rx="9" fill="none" stroke={metal} strokeWidth="3.4" />
    </svg>
  );
}
