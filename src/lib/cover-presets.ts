/** Presets de capa (mesh gradient). Para criar outro, adicione uma entrada: 3 a 4 cores, de qualquer tom suave. */
export type CoverPreset = { name: string; colors: string[] };

export const COVER_PRESETS: Record<string, CoverPreset> = {
  nevoa: { name: "Névoa", colors: ["#e3e8ef", "#c9d3e0", "#aebbcc", "#f1f4f8"] },
  areia: { name: "Areia", colors: ["#f1e4cf", "#e3cfae", "#f7eedc", "#d8be96"] },
  oceano: { name: "Oceano", colors: ["#bfe3ef", "#7fc4d8", "#4e9fc4", "#a8e0d6"] },
  lavanda: { name: "Lavanda", colors: ["#e3d8f5", "#c8b6eb", "#f4d3e6", "#f7e6f2"] },
  entardecer: { name: "Entardecer", colors: ["#ffd5b8", "#ff9f86", "#f58fa8", "#ffc7a0"] },
  mata: { name: "Mata", colors: ["#d6e8cc", "#a9d1a0", "#7db58a", "#e6f0d0"] },
};
