// Reduz os arquivos-fonte de public/ (jpg/png) a no máximo 1200 px no maior lado e recomprime.
// Só grava se o resultado for menor; mostra peso e dimensão antes e depois. Uso: npm run optimize:images
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const MAX = 1200;
const roots = ["public/avatars", "public/mock", "public/brand"];
const rows = [];

for (const dir of roots) {
  for (const name of readdirSync(dir)) {
    if (!/\.(jpe?g|png)$/i.test(name)) continue;
    const file = join(dir, name);
    const before = readFileSync(file);
    const meta = await sharp(before).metadata();
    const pipeline = sharp(before).rotate().resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true });
    const out = /\.png$/i.test(name)
      ? await pipeline.png({ compressionLevel: 9, effort: 10 }).toBuffer()
      : await pipeline.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toBuffer();
    const info = await sharp(out).metadata();
    const smaller = out.length < before.length;
    if (smaller) writeFileSync(file, out);
    rows.push({
      arquivo: file,
      antes: `${(before.length / 1024).toFixed(0)} KB ${meta.width}x${meta.height}`,
      depois: `${((smaller ? out.length : before.length) / 1024).toFixed(0)} KB ${smaller ? `${info.width}x${info.height}` : `${meta.width}x${meta.height}`}`,
    });
  }
}
console.table(rows);
console.log("total depois:", (roots.flatMap((d) => readdirSync(d).map((n) => statSync(join(d, n)).size)).reduce((a, b) => a + b, 0) / 1024).toFixed(0), "KB");
