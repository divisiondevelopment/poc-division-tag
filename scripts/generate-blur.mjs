// Gera src/lib/blur-data.ts: um placeholder minúsculo (data URI) para cada imagem de public/ usada com next/image.
// Rode depois de trocar ou otimizar imagens: npm run gen:blur (npm run optimize:images já chama).
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const dirs = ["avatars", "mock"];
const entries = [];
for (const dir of dirs) {
  for (const name of readdirSync(join("public", dir)).sort()) {
    if (!/\.(jpe?g|png)$/i.test(name)) continue;
    const buf = await sharp(join("public", dir, name)).rotate().resize(12, 12, { fit: "inside" }).blur(1).jpeg({ quality: 50 }).toBuffer();
    entries.push([`/${dir}/${name}`, `data:image/jpeg;base64,${buf.toString("base64")}`]);
  }
}

const body = entries.map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join("\n");
writeFileSync(
  "src/lib/blur-data.ts",
  `// GERADO por scripts/generate-blur.mjs (npm run gen:blur). Não editar à mão.\nexport const BLUR: Record<string, string> = {\n${body}\n};\n`,
);
console.log(`blur-data.ts: ${entries.length} imagens, ${(entries.reduce((n, [, v]) => n + v.length, 0) / 1024).toFixed(1)} KB de texto`);
