// Rend quelques images fixes du montage pour le vérifier sans tout rendre.
//   outputs/verif/image-<n>.png   (mi-taille : 540×960)
// Usage : npm run verifier                 12 images réparties sur tout le montage
//         npm run verifier -- 45 120 300   ces images-là (numéros d'image du montage)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { RACINE, optionsChrome } from "./outils.mjs";

const demandees = process.argv.slice(2).map(Number).filter((n) => Number.isInteger(n) && n >= 0);
const sortie = path.join(RACINE, "outputs", "verif");
fs.rmSync(sortie, { recursive: true, force: true });
fs.mkdirSync(sortie, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(RACINE, "src", "index.ts"), publicDir: path.join(RACINE, "public") });
const composition = await selectComposition({ serveUrl, id: "Montage", ...optionsChrome });
const total = composition.durationInFrames;
const images = demandees.length
  ? demandees.filter((n) => n < total)
  : Array.from({ length: 12 }, (_, i) => Math.min(total - 1, Math.round(((i + 0.5) * total) / 12)));

for (const image of [...new Set(images)]) {
  await renderStill({
    serveUrl,
    composition,
    frame: image,
    scale: 0.5,
    imageFormat: "png",
    output: path.join(sortie, `image-${String(image).padStart(5, "0")}.png`),
    ...optionsChrome,
  });
}
console.log(`${images.length} images dans outputs/verif/ (montage de ${total} images, ${(total / 30).toFixed(1)} s).`);
