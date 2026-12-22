// Geometria do QR do Bippo (DESIGN.md, "QR Code"): módulos redondos, olhos desenhados à parte e centro livre para o logo.
import QRCode from "qrcode";

/** Margem branca ao redor, em células. */
export const QUIET = 2;
/** Raio do módulo, em células (42%). */
export const DOT_RADIUS = 0.42;
/** Lado do centro livre em relação ao lado do QR (22%). */
export const CENTER_RATIO = 0.22;
/** Teto de área coberta no centro (25%): acima disso a correção H não garante a leitura. */
export const CENTER_MAX_AREA = 0.25;
export type QrDot = { x: number; y: number };
export type QrLayout = {
  /** Módulos por lado (sem margem). */
  count: number;
  /** Células por lado, com a margem. */
  total: number;
  dots: QrDot[];
  /** Todos os módulos num único `d` de <path>: cada um é um círculo de raio DOT_RADIUS feito com dois arcos. */
  path: string;
  /** Canto superior esquerdo de cada olho, em módulos. */
  eyes: [number, number][];
  /** Centro livre: início e lado, em módulos. */
  center: { start: number; size: number };
};

/** Matriz por endereço: calculada uma vez por sessão (o inline e o painel lg usam o mesmo QR). */
const cache = new Map<string, QrLayout>();

export function buildQr(value: string): QrLayout {
  let layout = cache.get(value);
  if (!layout) {
    layout = computeQr(value);
    cache.set(value, layout);
  }
  return layout;
}

function computeQr(value: string): QrLayout {
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "H" });
  const count = modules.size;

  // centro livre com a mesma paridade do QR, para ficar centrado nas células
  let size = Math.round(count * CENTER_RATIO);
  if ((count - size) % 2 !== 0) size += 1;
  const start = (count - size) / 2;
  if ((size / count) ** 2 > CENTER_MAX_AREA) throw new Error("QR: centro livre acima de 25% da área");

  const eyes: [number, number][] = [
    [0, 0],
    [count - 7, 0],
    [0, count - 7],
  ];
  const inEye = (r: number, c: number) => eyes.some(([ex, ey]) => c >= ex && c < ex + 7 && r >= ey && r < ey + 7);
  const inCenter = (r: number, c: number) => r >= start && r < start + size && c >= start && c < start + size;

  const dots: QrDot[] = [];
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!modules.get(r, c) || inEye(r, c) || inCenter(r, c)) continue;
      dots.push({ x: c + QUIET + 0.5, y: r + QUIET + 0.5 });
    }
  }
  return { count, total: count + QUIET * 2, dots, path: dotsPath(dots), eyes, center: { start, size } };
}

/** Um subpath por módulo: vai à borda esquerda do círculo e fecha com dois arcos de meia volta. */
function dotsPath(dots: QrDot[]): string {
  const r = DOT_RADIUS;
  const n = (v: number) => +v.toFixed(2);
  return dots.map((d) => `M${n(d.x - r)} ${n(d.y)}a${r} ${r} 0 1 0 ${n(2 * r)} 0a${r} ${r} 0 1 0 ${n(-2 * r)} 0`).join("");
}
