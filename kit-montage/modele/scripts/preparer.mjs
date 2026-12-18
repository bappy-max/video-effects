// Prépare les rushes reçus pour le montage.
//   rushes/<fichier>           la vidéo telle qu'envoyée (iPhone .MOV, .mp4…)
//   public/rushes/<nom>.mp4    convertie : H.264, 1080×1920, 30 images/s, couleurs SDR, voix normalisée
//   travail/<nom>.wav          le son en 16 kHz mono, pour la transcription
// Usage : npm run preparer [-- fichier…] [-- --refaire]
import fs from "node:fs";
import path from "node:path";
import { DOSSIER_PRETS, DOSSIER_RUSHES, DOSSIER_TRAVAIL, dureeEnSecondes, ffmpeg, ffprobe, nomDeRush } from "./outils.mjs";

const EXTENSIONS = [".mov", ".mp4", ".m4v", ".mkv", ".webm", ".avi"];
const args = process.argv.slice(2);
const refaire = args.includes("--refaire");
let fichiers = args.filter((arg) => !arg.startsWith("--"));
if (fichiers.length === 0) {
  fs.mkdirSync(DOSSIER_RUSHES, { recursive: true });
  fichiers = fs
    .readdirSync(DOSSIER_RUSHES)
    .filter((nom) => EXTENSIONS.includes(path.extname(nom).toLowerCase()))
    .sort()
    .map((nom) => path.join(DOSSIER_RUSHES, nom));
}
if (fichiers.length === 0) {
  console.log("Aucune vidéo dans rushes/. Y copier les vidéos reçues, puis relancer.");
  process.exit(1);
}

fs.mkdirSync(DOSSIER_PRETS, { recursive: true });
fs.mkdirSync(DOSSIER_TRAVAIL, { recursive: true });

// iPhone en HDR (HLG / Dolby Vision) : sans conversion, les couleurs sortent ternes ou délavées.
const VERS_SDR = [
  "zscale=t=linear:npl=100",
  "format=gbrpf32le",
  "zscale=p=bt709",
  "tonemap=hable:desat=0",
  "zscale=t=bt709:m=bt709:r=tv",
];

for (const fichier of fichiers) {
  const nom = nomDeRush(fichier);
  const sortie = path.join(DOSSIER_PRETS, `${nom}.mp4`);
  const son = path.join(DOSSIER_TRAVAIL, `${nom}.wav`);
  if (fs.existsSync(sortie) && !refaire) {
    console.log(`${nom} : déjà prêt (--refaire pour recommencer).`);
    continue;
  }
  const flux = JSON.parse(ffprobe(["-show_streams", "-of", "json", fichier])).streams;
  const video = flux.find((f) => f.codec_type === "video");
  const audio = flux.find((f) => f.codec_type === "audio");
  if (!video) {
    console.log(`${nom} : pas d'image dans ce fichier, ignoré.`);
    continue;
  }
  const hdr = ["arib-std-b67", "smpte2084"].includes(video.color_transfer);
  const filtres = [
    ...(hdr ? VERS_SDR : []),
    // Remplit le cadre vertical : une vidéo horizontale est recadrée au centre.
    "scale=1080:1920:force_original_aspect_ratio=increase",
    "crop=1080:1920",
    "format=yuv420p",
  ];
  const parametresSon = audio
    ? ["-af", "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000", "-c:a", "aac", "-b:a", "192k"]
    : ["-an"];
  console.log(`${nom} : conversion${hdr ? " (HDR → SDR)" : ""}…`);
  ffmpeg([
    "-y", "-i", fichier,
    "-vf", filtres.join(","),
    "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    ...parametresSon,
    "-movflags", "+faststart",
    sortie,
  ]);
  if (audio) {
    ffmpeg(["-y", "-i", sortie, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", son]);
  }
  const largeur = video.width;
  const hauteur = video.height;
  const rotation = Math.abs(Number(video.side_data_list?.find((d) => d.rotation !== undefined)?.rotation ?? 0));
  const horizontale = rotation === 90 ? hauteur > largeur : largeur > hauteur;
  console.log(
    `${nom} : prêt, ${dureeEnSecondes(sortie).toFixed(1)} s` +
      (audio ? "" : ", SANS SON (pas de transcription possible)") +
      (horizontale ? ", vidéo horizontale recadrée au centre" : ""),
  );
}
