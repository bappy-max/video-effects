// Propose un plan de coupe : garde la parole, enlève les silences entre les phrases.
//   travail/<nom>.mots.json  →  src/plan.json
// Un nouveau plan commence à chaque pause plus longue que --pause (0,45 s par défaut).
// Le plan proposé garde TOUT ce qui est dit, ratés compris : c'est à l'IA de le relire, d'enlever
// les phrases reprises ou ratées et de varier le cadre (zoom). Voir AGENTS.md, étape 4.
// Usage : npm run decouper [-- --pause=0.6] [-- --remplacer]
import fs from "node:fs";
import path from "node:path";
import { DOSSIER_PRETS, FICHIER_PLAN, arrondi, dureeEnSecondes, lireJson, lireTranscriptions } from "./outils.mjs";

const args = process.argv.slice(2);
const pause = Number(args.find((arg) => arg.startsWith("--pause="))?.split("=")[1] ?? 0.45) * 1000;
const AVANT = 0.12; // secondes gardées avant le premier mot (l'attaque de la voix)
const APRES = 0.2; // secondes gardées après le dernier mot (la fin du souffle)

if (fs.existsSync(FICHIER_PLAN) && lireJson(FICHIER_PLAN).plans.length > 0 && !args.includes("--remplacer")) {
  console.log("src/plan.json contient déjà un plan. Pour le remplacer : npm run decouper -- --remplacer");
  process.exit(1);
}

const transcriptions = lireTranscriptions();
if (transcriptions.length === 0) {
  console.log("Aucune transcription dans travail/. Lancer d'abord : npm run transcrire");
  process.exit(1);
}

const plans = [];
let dureeRushes = 0;
for (const { rush, mots } of transcriptions) {
  const duree = dureeEnSecondes(path.join(DOSSIER_PRETS, `${rush}.mp4`));
  dureeRushes += duree;
  let groupe = [];
  const fermer = () => {
    if (groupe.length === 0) return;
    plans.push({
      rush,
      debut: arrondi(Math.max(0, groupe[0].startMs / 1000 - AVANT)),
      fin: arrondi(Math.min(duree, groupe.at(-1).endMs / 1000 + APRES)),
      texte: groupe.map((mot) => mot.text).join("").trim(),
    });
    groupe = [];
  };
  for (const mot of mots) {
    if (groupe.length > 0 && mot.startMs - groupe.at(-1).endMs > pause) fermer();
    groupe.push(mot);
  }
  fermer();
}

// Deux plans qui se chevauchent (marges avant/après) sont réunis.
const fusionnes = [];
for (const plan of plans) {
  const precedent = fusionnes.at(-1);
  if (precedent && precedent.rush === plan.rush && plan.debut <= precedent.fin) {
    precedent.fin = plan.fin;
    precedent.texte += " " + plan.texte;
  } else {
    fusionnes.push({ ...plan });
  }
}

const lignes = fusionnes.map((plan) => "    " + JSON.stringify(plan));
fs.writeFileSync(FICHIER_PLAN, `{\n  "plans": [\n${lignes.join(",\n")}\n  ]\n}\n`);
const dureeMontage = fusionnes.reduce((total, plan) => total + plan.fin - plan.debut, 0);
console.log(
  `${fusionnes.length} plans écrits dans src/plan.json : ${dureeMontage.toFixed(1)} s gardées ` +
    `sur ${dureeRushes.toFixed(1)} s de rushes.`,
);
