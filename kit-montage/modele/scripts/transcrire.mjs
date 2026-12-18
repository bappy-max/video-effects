// Transcrit la voix de chaque rush, mot par mot, avec Whisper (en local, rien n'est envoyé en ligne).
//   travail/<nom>.wav  →  travail/<nom>.mots.json   un mot par ligne, temps en millisecondes
//                         travail/<nom>.texte.txt   le texte en phrases, avec les temps, pour relire
// Whisper et son modèle s'installent une seule fois dans ~/.kit-montage/ (la première fois :
// compilation d'une minute environ, puis téléchargement du modèle, 1,5 Go pour « medium »).
// Usage : npm run transcrire [-- --modele=small] [-- --refaire]
import { downloadWhisperModel, installWhisperCpp, transcribe } from "@remotion/install-whisper-cpp";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DOSSIER_TRAVAIL, ecrireListeJson, enPhrases, recollerMots } from "./outils.mjs";

const VERSION = "1.5.5";
const DOSSIER_WHISPER = path.join(os.homedir(), ".kit-montage", "whisper.cpp");
const args = process.argv.slice(2);
const refaire = args.includes("--refaire");
const modele = args.find((arg) => arg.startsWith("--modele="))?.split("=")[1] ?? "medium";

const sons = fs.existsSync(DOSSIER_TRAVAIL)
  ? fs.readdirSync(DOSSIER_TRAVAIL).filter((nom) => nom.endsWith(".wav")).sort()
  : [];
if (sons.length === 0) {
  console.log("Aucun son dans travail/. Lancer d'abord : npm run preparer");
  process.exit(1);
}

fs.mkdirSync(path.dirname(DOSSIER_WHISPER), { recursive: true });
await installWhisperCpp({ to: DOSSIER_WHISPER, version: VERSION, printOutput: false });
await downloadWhisperModel({ model: modele, folder: DOSSIER_WHISPER, printOutput: false });

for (const fichier of sons) {
  const nom = fichier.replace(/\.wav$/, "");
  const sortieMots = path.join(DOSSIER_TRAVAIL, `${nom}.mots.json`);
  if (fs.existsSync(sortieMots) && !refaire) {
    console.log(`${nom} : déjà transcrit (--refaire pour recommencer).`);
    continue;
  }
  console.log(`${nom} : transcription (modèle ${modele})…`);
  const resultat = await transcribe({
    inputPath: path.join(DOSSIER_TRAVAIL, fichier),
    whisperPath: DOSSIER_WHISPER,
    whisperCppVersion: VERSION,
    model: modele,
    tokenLevelTimestamps: true,
    language: "fr",
    printOutput: false,
  });
  const mots = recollerMots(resultat.transcription);
  ecrireListeJson(sortieMots, mots);
  fs.writeFileSync(path.join(DOSSIER_TRAVAIL, `${nom}.texte.txt`), enPhrases(mots));
  console.log(`${nom} : ${mots.length} mots → travail/${nom}.mots.json et travail/${nom}.texte.txt`);
}
