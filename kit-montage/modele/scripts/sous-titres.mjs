// Recale les mots dits sur le temps du montage, d'après le plan de coupe.
//   src/plan.json + travail/<nom>.mots.json  →  src/sous-titres.json   (pour les sous-titres)
//                                            →  travail/mots-montage.txt  (« à quelle image tombe ce mot »)
// À relancer après chaque changement du plan ou correction d'une transcription.
// Usage : npm run sous-titres
import fs from "node:fs";
import path from "node:path";
import { DOSSIER_TRAVAIL, FICHIER_PLAN, FICHIER_SOUS_TITRES, FPS, ecrireListeJson, lireJson, lireTranscriptions, secondes } from "./outils.mjs";

const plans = lireJson(FICHIER_PLAN).plans;
const motsParRush = Object.fromEntries(lireTranscriptions().map(({ rush, mots }) => [rush, mots]));

const sousTitres = [];
const lignes = [];
let debutPlanMs = 0;
plans.forEach((plan, index) => {
  // Même arrondi à l'image que dans src/plan.ts : les mots tombent pile sur l'image.
  const imagesDuPlan = Math.max(1, Math.round((plan.fin - plan.debut) * FPS));
  const dureePlanMs = (imagesDuPlan * 1000) / FPS;
  const mots = motsParRush[plan.rush];
  if (!mots) {
    console.log(`Plan ${index + 1} : pas de transcription pour le rush « ${plan.rush} ».`);
  }
  lignes.push(`— Plan ${index + 1} (${plan.rush}, ${plan.debut} → ${plan.fin} s du rush)`);
  for (const mot of mots ?? []) {
    const milieu = (mot.startMs + mot.endMs) / 2 - plan.debut * 1000;
    if (milieu < 0 || milieu >= dureePlanMs) continue;
    const startMs = Math.round(debutPlanMs + Math.max(0, mot.startMs - plan.debut * 1000));
    const endMs = Math.round(debutPlanMs + Math.min(dureePlanMs, mot.endMs - plan.debut * 1000));
    const texte = mot.text.trim();
    sousTitres.push({
      text: sousTitres.length === 0 ? texte : ` ${texte}`,
      startMs,
      endMs: Math.max(startMs + 1, endMs),
      timestampMs: null,
      confidence: mot.confidence ?? null,
    });
    lignes.push(`image ${String(Math.round((startMs / 1000) * FPS)).padStart(5)}  (${secondes(startMs)} s)  ${texte}`);
  }
  debutPlanMs += dureePlanMs;
});

ecrireListeJson(FICHIER_SOUS_TITRES, sousTitres);
fs.mkdirSync(DOSSIER_TRAVAIL, { recursive: true });
fs.writeFileSync(path.join(DOSSIER_TRAVAIL, "mots-montage.txt"), lignes.join("\n") + "\n");
console.log(
  `${sousTitres.length} mots dans src/sous-titres.json ; montage de ${secondes(debutPlanMs)} s ` +
    `(${Math.round((debutPlanMs / 1000) * FPS)} images). Repères : travail/mots-montage.txt`,
);
