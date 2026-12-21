// Medição de texto com os TTF do Geist (src/fonts/og): larguras de avanço lidas do arquivo (cmap + hmtx), sem kerning.
// Só no servidor. Usada para quebrar e encurtar o texto do card de compartilhar antes do satori e da prévia.
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Font = { unitsPerEm: number; advance: (cp: number) => number };

function parseTtf(buf: Buffer): Font {
  const tables = new Map<string, number>();
  const numTables = buf.readUInt16BE(4);
  for (let i = 0; i < numTables; i++) {
    const rec = 12 + i * 16;
    tables.set(buf.toString("latin1", rec, rec + 4), buf.readUInt32BE(rec + 8));
  }
  const head = tables.get("head")!;
  const hhea = tables.get("hhea")!;
  const hmtx = tables.get("hmtx")!;
  const cmap = tables.get("cmap")!;
  const unitsPerEm = buf.readUInt16BE(head + 18);
  const numberOfHMetrics = buf.readUInt16BE(hhea + 34);
  const glyphAdvance = (g: number) => buf.readUInt16BE(hmtx + 4 * Math.min(g, numberOfHMetrics - 1));

  // subtabela Unicode: formato 12 (3/10) se houver, senão formato 4 (3/1)
  const n = buf.readUInt16BE(cmap + 2);
  let f12 = -1;
  let f4 = -1;
  for (let i = 0; i < n; i++) {
    const rec = cmap + 4 + i * 8;
    const [pid, eid, off] = [buf.readUInt16BE(rec), buf.readUInt16BE(rec + 2), cmap + buf.readUInt32BE(rec + 4)];
    if (pid === 3 && eid === 10 && buf.readUInt16BE(off) === 12) f12 = off;
    if (pid === 3 && eid === 1 && buf.readUInt16BE(off) === 4) f4 = off;
  }
  const glyphOf = (cp: number): number => {
    if (f12 >= 0) {
      const groups = buf.readUInt32BE(f12 + 12);
      for (let i = 0; i < groups; i++) {
        const g = f12 + 16 + i * 12;
        const start = buf.readUInt32BE(g);
        const end = buf.readUInt32BE(g + 4);
        if (cp >= start && cp <= end) return buf.readUInt32BE(g + 8) + (cp - start);
      }
      return 0;
    }
    const segX2 = buf.readUInt16BE(f4 + 6);
    const ends = f4 + 14;
    const starts = ends + segX2 + 2;
    const deltas = starts + segX2;
    const ranges = deltas + segX2;
    for (let i = 0; i < segX2; i += 2) {
      const end = buf.readUInt16BE(ends + i);
      if (cp > end) continue;
      const start = buf.readUInt16BE(starts + i);
      if (cp < start) return 0;
      const delta = buf.readInt16BE(deltas + i);
      const range = buf.readUInt16BE(ranges + i);
      if (range === 0) return (cp + delta) & 0xffff;
      const g = buf.readUInt16BE(ranges + i + range + 2 * (cp - start));
      return g === 0 ? 0 : (g + delta) & 0xffff;
    }
    return 0;
  };
  const cache = new Map<number, number>();
  return {
    unitsPerEm,
    advance: (cp) => {
      let w = cache.get(cp);
      if (w === undefined) cache.set(cp, (w = glyphAdvance(glyphOf(cp))));
      return w;
    },
  };
}

const fonts = new Map<number, Font>();
function font(weight: 400 | 600): Font {
  let f = fonts.get(weight);
  if (!f) {
    const file = weight === 600 ? "Geist-SemiBold.ttf" : "Geist-Regular.ttf";
    f = parseTtf(readFileSync(join(process.cwd(), "src/fonts/og", file)));
    fonts.set(weight, f);
  }
  return f;
}

/** Largura do texto em px (letterSpacing 0, sem kerning). NBSP mede como espaço. */
export function textWidth(text: string, size: number, weight: 400 | 600): number {
  const f = font(weight);
  let units = 0;
  for (const ch of text.replace(/\u00A0/g, " ")) units += f.advance(ch.codePointAt(0)!);
  return (units / f.unitsPerEm) * size;
}

/** Corta com reticências até caber em `max`. */
export function ellipsize(text: string, size: number, weight: 400 | 600, max: number): string {
  if (textWidth(text, size, weight) <= max) return text;
  let t = text;
  while (t.length > 1 && textWidth(`${t.trimEnd()}…`, size, weight) > max) t = t.slice(0, -1);
  return `${t.trimEnd()}…`;
}

/** Quebra por palavras em até `maxLines` linhas de largura `max`; o que sobrar vai para a última, com reticências. */
export function wrapLines(text: string, size: number, weight: 400 | 600, max: number, maxLines: number): string[] {
  const lines: string[] = [];
  for (const word of text.trim().split(/\s+/)) {
    const last = lines[lines.length - 1];
    if (last !== undefined && textWidth(`${last} ${word}`, size, weight) <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  const kept = lines.slice(0, maxLines);
  if (lines.length > maxLines) kept[maxLines - 1] = lines.slice(maxLines - 1).join(" ");
  return kept.map((l) => ellipsize(l, size, weight, max));
}
