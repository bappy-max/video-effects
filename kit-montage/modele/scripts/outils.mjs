// Petites fonctions partagées par les scripts du montage.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export const FPS = 30;
export const RACINE = path.resolve(import.meta.dirname, "..");
export const DOSSIER_RUSHES = path.join(RACINE, "rushes"); // vidéos reçues, telles quelles
export const DOSSIER_PRETS = path.join(RACINE, "public", "rushes"); // vidéos converties pour Remotion
export const DOSSIER_TRAVAIL = path.join(RACINE, "travail"); // sons 16 kHz, transcriptions
export const FICHIER_PLAN = path.join(RACINE, "src", "plan.json");
export const FICHIER_SOUS_TITRES = path.join(RACINE, "src", "sous-titres.json");

// ffmpeg et ffprobe fournis par Remotion : rien à installer sur la machine.
export const ffmpeg = (args) => lancer("npx", ["remotion", "ffmpeg", "-hide_banner", "-v", "error", ...args]);
export const ffprobe = (args) => lancer("npx", ["remotion", "ffprobe", "-v", "error", ...args]);

const lancer = (commande, args) => {
  const resultat = spawnSync(commande, args, { cwd: RACINE, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (resultat.status !== 0) {
    throw new Error(`Échec de ${args.slice(0, 2).join(" ")} :\n${resultat.stderr || resultat.stdout}`);
  }
  return resultat.stdout;
};

// « IMG 7155.MOV » → « img-7155 » : le nom du rush dans le plan.
export const nomDeRush = (fichier) =>
  path
    .basename(fichier, path.extname(fichier))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "rush";

export const dureeEnSecondes = (fichier) =>
  Number(ffprobe(["-show_entries", "format=duration", "-of", "csv=p=0", fichier]).trim());

export const lireJson = (fichier) => JSON.parse(fs.readFileSync(fichier, "utf8"));

// Une ligne par élément : facile à relire et à corriger à la main.
export const ecrireListeJson = (fichier, liste) => {
  fs.mkdirSync(path.dirname(fichier), { recursive: true });
  const lignes = liste.map((element) => "  " + JSON.stringify(element));
  fs.writeFileSync(fichier, liste.length ? `[\n${lignes.join(",\n")}\n]\n` : "[]\n");
};

// Transcriptions présentes : [{ rush, mots }] dans l'ordre des noms.
export const lireTranscriptions = () => {
  if (!fs.existsSync(DOSSIER_TRAVAIL)) return [];
  return fs
    .readdirSync(DOSSIER_TRAVAIL)
    .filter((nom) => nom.endsWith(".mots.json"))
    .sort()
    .map((nom) => ({
      rush: nom.replace(/\.mots\.json$/, ""),
      mots: lireJson(path.join(DOSSIER_TRAVAIL, nom)),
    }));
};

// Chrome pour les rendus. NAVIGATEUR=/chemin/vers/chrome impose un navigateur (facultatif).
// Derrière un proxy (machine d'entreprise, session cloud), Chrome doit passer par lui pour charger
// les polices Google ; sans proxy, rien ne change.
const proxy = process.env.HTTPS_PROXY ?? process.env.https_proxy;
export const optionsChrome = {
  browserExecutable: process.env.NAVIGATEUR ?? null,
  chromiumOptions: proxy
    ? { flags: { "no-proxy-server": false, "proxy-server": proxy, "proxy-bypass-list": "localhost;127.0.0.1;[::1]" } }
    : {},
};

export const secondes = (ms) => (ms / 1000).toFixed(2).replace(".", ",");
export const arrondi = (nombre) => Math.round(nombre * 100) / 100;

// Whisper rend des morceaux de mots (« vér », « ifier ») : on les recolle. Un morceau qui commence
// par une espace ouvre un nouveau mot ; la ponctuation et les suites se collent au mot d'avant.
export const recollerMots = (morceaux) => {
  const mots = [];
  for (const morceau of morceaux) {
    const texte = morceau.text;
    if (texte.trim() === "" || /^\s*\[_/.test(texte)) continue;
    const debut = morceau.offsets.from;
    const fin = morceau.offsets.to;
    const precedent = mots.at(-1);
    if (precedent && !texte.startsWith(" ")) {
      precedent.text += texte;
      precedent.endMs = Math.max(precedent.endMs, fin);
      continue;
    }
    mots.push({
      text: mots.length === 0 ? texte.trimStart() : texte,
      startMs: debut,
      endMs: fin,
      timestampMs: null,
      confidence: Math.round((morceau.tokens?.[0]?.p ?? 1) * 100) / 100,
    });
  }
  return mots;
};

// Le texte en phrases : une ligne à chaque pause de plus de 0,6 s ou à chaque point.
export const enPhrases = (mots) => {
  const lignes = [];
  let ligne = null;
  for (const mot of mots) {
    if (!ligne || mot.startMs - ligne.fin > 600) {
      ligne = { debut: mot.startMs, fin: mot.endMs, texte: "" };
      lignes.push(ligne);
    }
    ligne.texte += mot.text;
    ligne.fin = mot.endMs;
    if (/[.!?]$/.test(mot.text)) ligne = null;
  }
  return lignes.map((l) => `${secondes(l.debut)} → ${secondes(l.fin)} s  ${l.texte.trim()}`).join("\n") + "\n";
};
