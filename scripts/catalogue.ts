// Génère, à partir des fiches, les deux listes d'effets :
// - index.md : pour les IA qui lisent le dépôt (liens vers les fiches)
// - llms.txt : pour les IA qui lisent le site (liens vers les pages Markdown)
import { writeFileSync } from "node:fs";
import type { Fiche } from "./sync-registry.ts";

// Adresse publique du site (GitHub Pages). SITE_URL la remplace au besoin.
const SITE_PUBLIC = "https://bappy-max.github.io/video-effects";

// Adresse publique du site, sans « / » final (SITE_URL la remplace au déploiement).
export const adresseDuSite = () =>
  (process.env.SITE_URL ?? SITE_PUBLIC).replace(/\/$/, "");

const GENERE =
  "Fichier généré par `npm run sync` à partir des fiches effect.md. Ne pas modifier à la main.";

const parCategorie = (fiches: Fiche[]) =>
  [...new Set(fiches.map((f) => f.categorie))]
    .sort((a, b) => a.localeCompare(b, "fr"))
    .map((categorie) => ({
      categorie,
      fiches: fiches.filter((f) => f.categorie === categorie),
    }));

const duree = (f: Fiche) =>
  `${Number((f.duree / f.fps).toFixed(2)).toLocaleString("fr-FR")} s`;

const cellule = (texte: string) => texte.replaceAll("|", "\\|");

export const genererIndex = (fiches: Fiche[]) =>
  [
    "# Video Effects — index des effets",
    `> ${GENERE}`,
    "Bibliothèque d'effets vidéo Remotion. Chaque effet est un dossier `elements/<slug>/` qui contient le composant `<slug>.tsx`, la fiche `effect.md` (quand l'utiliser, réglages, exemple d'appel) et l'aperçu `preview.mp4`. Pour utiliser un effet dans un autre projet vidéo, suivre `AGENTS.md`.",
    `${fiches.length} effet${fiches.length > 1 ? "s" : ""}.`,
    ...parCategorie(fiches).map(({ categorie, fiches: liste }) =>
      [
        `## ${categorie}`,
        "",
        "| Effet | Tags | Durée | Loopable | Description |",
        "|---|---|---|---|---|",
        ...liste.map(
          (f) =>
            `| [${cellule(f.nom)}](elements/${f.slug}/effect.md) \`${f.slug}\` | ${cellule(f.tags.join(", "))} | ${duree(f)} | ${f.loopable ? "oui" : "non"} | ${cellule(f.description)} |`,
        ),
      ].join("\n"),
    ),
    "",
  ].join("\n\n");

export const genererLlmsTxt = (fiches: Fiche[], siteUrl: string) =>
  [
    "# Video Effects",
    "> Bibliothèque d'effets vidéo pour Remotion, avec des fiches en français. Chaque effet a une page avec un aperçu, une fiche (quand l'utiliser, réglages, exemple d'appel), son code source et sa commande d'installation.",
    `Pour installer un effet dans un projet Remotion : \`npx remotion elements use ${siteUrl || "<adresse-du-site>"}/elements/<slug> --composition <composition-id> --yes\`. Le document Markdown de chaque effet, en lien ci-dessous, contient la fiche, la commande et le code source à copier.`,
    ...parCategorie(fiches).map(({ categorie, fiches: liste }) =>
      [
        `## ${categorie}`,
        "",
        ...liste.map(
          (f) =>
            `- [${f.nom}](${siteUrl}/elements/${f.slug}.md): ${f.description} Tags : ${f.tags.join(", ")}. Durée : ${duree(f)}. Loopable : ${f.loopable ? "oui" : "non"}.`,
        ),
      ].join("\n"),
    ),
    "",
  ].join("\n\n");

export const ecrireCatalogue = (fiches: Fiche[]) => {
  // Adresse publique du site, sans « / » final (voir l'étape de déploiement).
  const siteUrl = adresseDuSite();
  const llms = genererLlmsTxt(fiches, siteUrl);
  writeFileSync("index.md", genererIndex(fiches));
  writeFileSync("llms.txt", llms);
  writeFileSync("public/llms.txt", llms);
};
