// Rend l'aperçu elements/<slug>/preview.mp4 de chaque effet (ou d'un seul).
// Usage : npm run render-previews -- [--element=<slug>] [--categorie=<catégorie>] [--browser-executable=<chemin>]
import path from "node:path";
import { parseArgs } from "node:util";
import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia } from "@remotion/renderer";
import { synchroniser } from "./sync-registry.ts";

const { values } = parseArgs({
  options: {
    element: { type: "string" },
    categorie: { type: "string" },
    "browser-executable": { type: "string" },
    help: { type: "boolean", short: "h" },
  },
});

if (values.help) {
  console.log(
    "Usage : npm run render-previews -- [--element=<slug>] [--categorie=<catégorie>] [--browser-executable=<chemin>]",
  );
  process.exit(0);
}

const fiches = synchroniser();
const selection = fiches.filter(
  ({ slug, categorie }) =>
    (values.element === undefined || slug === values.element) &&
    (values.categorie === undefined || categorie === values.categorie),
);

if (selection.length === 0)
  throw new Error(`Effet inconnu : ${values.element ?? values.categorie}`);

const browserExecutable = values["browser-executable"] ?? null;

// Remotion fait passer Chrome en direct, sans proxy. Derrière un proxy (session cloud),
// les polices Google ne se chargeraient pas : on lui redonne le proxy de la machine.
const proxy = process.env.HTTPS_PROXY ?? process.env.https_proxy;
const chromiumOptions = proxy
  ? {
      flags: {
        "no-proxy-server": false,
        "proxy-server": proxy,
        "proxy-bypass-list": "localhost;127.0.0.1;[::1]",
      },
    }
  : {};
const serveUrl = await bundle({
  entryPoint: path.resolve("remotion/index.ts"),
});
const compositions = await getCompositions({
  serveUrl,
  browserExecutable,
  chromiumOptions,
});

for (const fiche of selection) {
  const composition = compositions.find(({ id }) => id === fiche.slug);
  if (!composition)
    throw new Error(`Composition d'aperçu manquante : ${fiche.slug}`);

  const sortie = path.join("elements", fiche.slug, "preview.mp4");
  console.log(`Rendu de « ${fiche.nom} » → ${sortie}`);
  await renderMedia({
    serveUrl,
    composition,
    browserExecutable,
    chromiumOptions,
    codec: "h264",
    crf: 28,
    // Couleurs identiques dans le navigateur et dans le Studio.
    colorSpace: "bt709",
    // Les aperçus de la catégorie Sons gardent leur son ; les autres sont muets.
    muted: fiche.categorie !== "Sons",
    // Aperçu léger : moitié de la taille de la composition (540x960 en vertical).
    scale: 0.5,
    outputLocation: sortie,
  });
}

console.log("Aperçus rendus. Regarde-les avant de committer.");
