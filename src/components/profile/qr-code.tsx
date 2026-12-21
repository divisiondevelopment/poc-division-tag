"use client";

import { useMemo } from "react";
import { buildQr, DOT_RADIUS, QUIET } from "@/lib/qr";

type Props = {
  value: string;
  /** Lado do QR em px, incluindo a margem branca. */
  size: number;
  label: string;
  /** Logo da empresa no centro; sem logo, entra o avatar; sem os dois, o tile fica vazio. */
  logo?: string;
  avatar?: string;
  /** Fundo do tile do centro quando há logo: "brand" (cor da empresa, para logos claros) ou "light"/ausente (bg). */
  logoBackground?: "brand" | "light";
  /** Pontos entram do centro para fora (só o QR inline; respeita prefers-reduced-motion). */
  animate?: boolean;
  className?: string;
};

/** QR do Bippo: módulos redondos em primary, olhos em contorno com miolo `qr-eye`, tile branco no centro. DESIGN.md "QR Code". */
export function QrCode({ value, size, label, logo, avatar, logoBackground, animate = false, className = "" }: Props) {
  const qr = useMemo(() => buildQr(value), [value]);
  const { total, center } = qr;
  const pct = (cells: number) => `${(cells / total) * 100}%`;
  const enter = animate ? "qr-dot" : "";

  return (
    <div className={`relative rounded-tile bg-bg text-primary ${className}`} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${total} ${total}`} width={size} height={size} role="img" aria-label={label} className="block">
        {qr.dots.map((d) => (
          <circle
            key={`${d.x}-${d.y}`}
            cx={d.x}
            cy={d.y}
            r={DOT_RADIUS}
            fill="currentColor"
            className={enter}
            style={animate ? { animationDelay: `${d.delay}ms` } : undefined}
          />
        ))}
        {qr.eyes.map(([x, y]) => (
          <g key={`${x}-${y}`} className={animate ? "qr-eye" : ""}>
            <rect x={x + QUIET + 0.5} y={y + QUIET + 0.5} width={6} height={6} rx={1.5} fill="none" stroke="currentColor" strokeWidth={1} />
            <rect x={x + QUIET + 2} y={y + QUIET + 2} width={3} height={3} rx={1.1} className="fill-qr-eye" />
          </g>
        ))}
      </svg>
      <div
        aria-hidden="true"
        className={`absolute flex items-center justify-center overflow-hidden rounded-tile ${logo && logoBackground === "brand" ? "bg-brand" : "bg-bg"} ${animate ? "qr-eye" : ""}`}
        style={{ left: pct(center.start + QUIET), top: pct(center.start + QUIET), width: pct(center.size), height: pct(center.size) }}
      >
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- SVG de marca, sem otimização
          <img src={logo} alt="" className="size-full object-contain" style={{ padding: "12%" }} />
        ) : avatar ? (
          // eslint-disable-next-line @next/next/no-img-element -- recorte do avatar, tamanho minúsculo
          <img src={avatar} alt="" className="size-full object-cover object-top" />
        ) : null}
      </div>
    </div>
  );
}
