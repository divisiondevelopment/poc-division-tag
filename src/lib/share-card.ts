// Card de compartilhar (DESIGN.md "Sheet de compartilhar"): medidas compartilhadas entre a prévia do sheet e o PNG.

/**
 * Base da prévia (px CSS); o PNG é a mesma composição em 3x (1080x1080). Quadrado: em 4:5 sobrariam ~46 px vazios.
 * Capa de 160 (44%), foto de 80 com metade sobre a capa, placa do logo 56x96 (altura x largura), rodapé de 48.
 */
export const SHARE_CARD = {
  width: 360,
  height: 360,
  scale: 3,
  cover: 160,
  avatar: 80,
  logoH: 56,
  logoW: 96,
  footer: 48,
} as const;
export const SHARE_CARD_PNG = { width: SHARE_CARD.width * SHARE_CARD.scale, height: SHARE_CARD.height * SHARE_CARD.scale } as const;

/** Endereço do PNG gerado com next/og; `palette`: a paleta ativa (cor da capa e da placa sem brandColor). */
export const shareCardUrl = (username: string, palette?: string) =>
  `/api/share-card/${encodeURIComponent(username)}${palette ? `?palette=${encodeURIComponent(palette)}` : ""}`;
export const shareCardFilename = (username: string) => `bippo-${username}.png`;

/** Divisor ondulado (efeito de ticket): linha em zigue-zague suave de `width` x 12, período 12, amplitude 3. */
export function wavePath(width: number, height = 12, period = 12, amplitude = 3): string {
  const mid = height / 2;
  const half = period / 2;
  let d = `M0 ${mid}`;
  for (let x = 0, up = true; x < width; x += half, up = !up) {
    d += ` Q${x + half / 2} ${up ? mid - amplitude * 2 : mid + amplitude * 2} ${x + half} ${mid}`;
  }
  return d;
}
