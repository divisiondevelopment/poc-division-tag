/**
 * Presets de capa. Dois tipos de renderizador:
 *  - "mesh": 3 a 4 manchas radiais desfocadas + granulado (CoverMesh);
 *  - "linear": linear-gradient diagonal de 2 ou 3 cores, sem granulado nem blur (CoverLinear),
 *    com um ponto de luz opcional (radial branco esmaecendo para transparente).
 * Para criar outro preset, adicione uma entrada em COVER_PRESETS (chave única, em minúsculas).
 */
export type CoverGroup = "claros" | "vivos" | "escuros" | "suaves";

/** Ponto de luz: centro em % da capa e opacidade do branco (0,4 a 0,6). */
export type CoverLight = { x: number; y: number; opacity?: number };

export type CoverPreset = { name: string; group: CoverGroup } & (
  | { type: "mesh"; colors: string[] }
  | { type: "linear"; colors: string[]; /** graus; padrão 135 */ angle?: number; light?: CoverLight }
);

/** Ordem e nomes dos grupos na tela de seleção. */
export const COVER_GROUPS: { id: CoverGroup; name: string }[] = [
  { id: "claros", name: "Claros" },
  { id: "vivos", name: "Vívidos" },
  { id: "escuros", name: "Escuros" },
  { id: "suaves", name: "Suaves" },
];

const TOP_RIGHT: CoverLight = { x: 85, y: 12 };
const TOP_LEFT: CoverLight = { x: 15, y: 12 };

export const COVER_PRESETS: Record<string, CoverPreset> = {
  // Claros
  ceu: { name: "Céu", group: "claros", type: "linear", colors: ["#ffffff", "#bfe0fa"] },
  menta: { name: "Menta", group: "claros", type: "linear", colors: ["#bdefe0", "#d9ccf5"] },
  pessego: { name: "Pêssego", group: "claros", type: "linear", colors: ["#fff1dc", "#ffb8a0"] },
  algodao: { name: "Algodão", group: "claros", type: "linear", colors: ["#ffd3e6", "#dccbf7"] },
  nevoa: { name: "Névoa", group: "claros", type: "linear", colors: ["#eef1f5", "#b9c6d8"] },
  areia: { name: "Areia", group: "claros", type: "linear", colors: ["#f0e2c8", "#fbf3e4"] },
  // Vívidos
  aurora: { name: "Aurora", group: "vivos", type: "linear", colors: ["#6a3df0", "#d12fd0", "#ffb3e0"], light: TOP_RIGHT },
  oceano: { name: "Oceano", group: "vivos", type: "linear", colors: ["#19d3c5", "#1f5fe0"], light: TOP_LEFT },
  citrico: { name: "Cítrico", group: "vivos", type: "linear", colors: ["#22d3ee", "#a3e635"], light: TOP_RIGHT },
  "por-do-sol": { name: "Pôr do sol", group: "vivos", type: "linear", colors: ["#ff9a2e", "#e5322d"], light: { x: 20, y: 10 } },
  coral: { name: "Coral", group: "vivos", type: "linear", colors: ["#ff6fae", "#ffe08a"], light: TOP_RIGHT },
  uva: { name: "Uva", group: "vivos", type: "linear", colors: ["#6d28d9", "#f472b6"], light: TOP_RIGHT },
  safira: { name: "Safira", group: "vivos", type: "linear", colors: ["#0b2a6b", "#6fb4ff"], light: { x: 80, y: 10 } },
  flamingo: { name: "Flamingo", group: "vivos", type: "linear", colors: ["#d61c8c", "#ff9fc8"], light: TOP_RIGHT },
  // Escuros
  noite: { name: "Noite", group: "escuros", type: "linear", colors: ["#0b1b3d", "#14717f"], light: { x: 85, y: 10, opacity: 0.4 } },
  grafite: { name: "Grafite", group: "escuros", type: "linear", colors: ["#2a2d32", "#7a7f87"] },
  petroleo: { name: "Petróleo", group: "escuros", type: "linear", colors: ["#0b4f5c", "#5fc9b4"] },
  ameixa: { name: "Ameixa", group: "escuros", type: "linear", colors: ["#2b0f3f", "#b79ae0"] },
  floresta: { name: "Floresta", group: "escuros", type: "linear", colors: ["#0f3b26", "#5dbfa3"] },
  carvao: { name: "Carvão", group: "escuros", type: "linear", colors: ["#0c0d10", "#4b5c70"] },
  // Suaves (mesh)
  "suave-nevoa": { name: "Névoa", group: "suaves", type: "mesh", colors: ["#e3e8ef", "#c9d3e0", "#aebbcc", "#f1f4f8"] },
  "suave-areia": { name: "Areia", group: "suaves", type: "mesh", colors: ["#f1e4cf", "#e3cfae", "#f7eedc", "#d8be96"] },
  "suave-oceano": { name: "Oceano", group: "suaves", type: "mesh", colors: ["#bfe3ef", "#7fc4d8", "#4e9fc4", "#a8e0d6"] },
  "suave-lavanda": { name: "Lavanda", group: "suaves", type: "mesh", colors: ["#e3d8f5", "#c8b6eb", "#f4d3e6", "#f7e6f2"] },
  "suave-entardecer": { name: "Entardecer", group: "suaves", type: "mesh", colors: ["#ffd5b8", "#ff9f86", "#f58fa8", "#ffc7a0"] },
  "suave-mata": { name: "Mata", group: "suaves", type: "mesh", colors: ["#d6e8cc", "#a9d1a0", "#7db58a", "#e6f0d0"] },
};
