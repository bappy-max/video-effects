// Rend la vidéo finie, puis règle le son pour les réseaux sociaux.
//   1. rendu Remotion  →  travail/rendu-brut.mp4
//   2. son normalisé à −14 LUFS, crêtes limitées à −1 dB (un bruitage sur la voix ne sature plus)
//                      →  outputs/<nom>.mp4
// Usage : npm run rendu [-- <nom>]     (« montage » par défaut)
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { DOSSIER_TRAVAIL, RACINE, ffmpeg, nomDeRush, optionsChrome } from "./outils.mjs";

const nom = nomDeRush(process.argv[2] ?? "montage");
const brut = path.join(DOSSIER_TRAVAIL, "rendu-brut.mp4");
const sortie = path.join(RACINE, "outputs", `${nom}.mp4`);
fs.mkdirSync(path.dirname(sortie), { recursive: true });
fs.mkdirSync(DOSSIER_TRAVAIL, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(RACINE, "src", "index.ts"), publicDir: path.join(RACINE, "public") });
const composition = await selectComposition({ serveUrl, id: "Montage", ...optionsChrome });
let dernier = -1;
await renderMedia({
  serveUrl,
  composition,
  codec: "h264",
  crf: 18,
  outputLocation: brut,
  ...optionsChrome,
  onProgress: ({ progress }) => {
    const pourcent = Math.floor(progress * 10) * 10;
    if (pourcent > dernier) {
      dernier = pourcent;
      console.log(`Rendu : ${pourcent} %`);
    }
  },
});

ffmpeg([
  "-y", "-i", brut,
  "-c:v", "copy",
  "-af", "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000",
  "-c:a", "aac", "-b:a", "192k",
  "-movflags", "+faststart",
  sortie,
]);
console.log(`Vidéo finie : outputs/${nom}.mp4 (${(composition.durationInFrames / 30).toFixed(1)} s)`);
