// Lit la fiche effect.md de chaque effet et génère :
// - elements/registry.ts : la liste des effets (métadonnées)
// - remotion/components.ts et remotion/Root.tsx : les composants et compositions d'aperçu du Studio
// - index.md et llms.txt : la liste des effets pour les IA (scripts/catalogue.ts)
// et copie chaque preview.mp4 dans public/previews/ et les médias d'exemple dans public/medias/ pour le site.
// Usage : npm run sync
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { adresseDuSite, ecrireCatalogue } from "./catalogue.ts";

export type Fiche = {
  slug: string;
  nom: string;
  categorie: string;
  tags: string[];
  description: string;
  duree: number;
  fps: number;
  loopable: boolean;
  dimensions: { width: number; height: number } | null;
  mode: "wrapped" | "component-owned-sequence";
  fondApercu: string;
  imageAffiche: number;
  formatApercu: { width: number; height: number };
  propsInitiales: Record<string, unknown> | null;
  dependances: string[];
  // Réglage → fichier d'exemple du dossier medias/ (ex. { videoUrl: "exemple-video-1.mp4" }).
  medias: Record<string, string>;
  // Effets de la catégorie Sons conseillés avec cet effet (ex. ["son-tampon"]).
  sons: string[];
  composant: string;
  corps: string;
};

const DOSSIER = path.resolve("elements");
const MEDIAS = path.resolve("medias");

// « videoUrl=exemple-video-1.mp4, photoUrl=exemple-photo.jpg » → { videoUrl: "…", photoUrl: "…" }
const lireMedias = (valeur: string | undefined, slug: string) => {
  const medias: Record<string, string> = {};
  for (const morceau of (valeur ?? "").split(",")) {
    if (morceau.trim() === "") continue;
    const [reglage, fichier] = morceau.split("=").map((texte) => texte.trim());
    if (!/^[a-z][A-Za-z0-9]*Url$/.test(reglage ?? "") || !fichier) {
      throw new Error(
        `${slug}/effect.md : « medias » s'écrit reglageUrl=fichier (ex. videoUrl=exemple-video-1.mp4)`,
      );
    }
    if (!existsSync(path.join(MEDIAS, fichier))) {
      throw new Error(`${slug}/effect.md : fichier manquant medias/${fichier}`);
    }
    medias[reglage] = fichier;
  }
  return medias;
};

const nomDuComposant = (slug: string) =>
  slug
    .split("-")
    .map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join("");

const entier = (valeur: string | undefined, cle: string, slug: string) => {
  const nombre = Number(valeur);
  if (!Number.isInteger(nombre) || nombre <= 0) {
    throw new Error(
      `${slug}/effect.md : « ${cle} » doit être un entier positif`,
    );
  }
  return nombre;
};

const taille = (valeur: string, slug: string) => {
  const [width, height] = valeur.split("x").map(Number);
  if (!Number.isInteger(width) || !Number.isInteger(height)) {
    throw new Error(
      `${slug}/effect.md : format attendu 1080x1920, reçu « ${valeur} »`,
    );
  }
  return { width, height };
};

export const lireFiche = (slug: string): Fiche => {
  const fichier = path.join(DOSSIER, slug, "effect.md");
  const texte = readFileSync(fichier, "utf8");
  const bloc = texte.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!bloc) throw new Error(`${slug}/effect.md : en-tête --- manquant`);

  const champs: Record<string, string> = {};
  for (const ligne of bloc[1].split("\n")) {
    if (ligne.trim() === "") continue;
    const separateur = ligne.indexOf(":");
    if (separateur === -1) {
      throw new Error(`${slug}/effect.md : ligne illisible « ${ligne} »`);
    }
    champs[ligne.slice(0, separateur).trim()] = ligne
      .slice(separateur + 1)
      .trim();
  }

  for (const cle of [
    "slug",
    "nom",
    "categorie",
    "tags",
    "description",
    "duree",
    "loopable",
  ]) {
    if (!champs[cle])
      throw new Error(`${slug}/effect.md : « ${cle} » manquant`);
  }
  if (champs.slug !== slug) {
    throw new Error(
      `${slug}/effect.md : le slug doit être le nom du dossier (« ${slug} »)`,
    );
  }
  if (!["oui", "non"].includes(champs.loopable)) {
    throw new Error(`${slug}/effect.md : « loopable » vaut oui ou non`);
  }
  const mode = champs.mode ?? "wrapped";
  if (mode !== "wrapped" && mode !== "component-owned-sequence") {
    throw new Error(
      `${slug}/effect.md : « mode » vaut wrapped ou component-owned-sequence`,
    );
  }

  const composant = nomDuComposant(slug);
  const source = path.join(DOSSIER, slug, `${slug}.tsx`);
  if (!existsSync(source))
    throw new Error(`Fichier manquant : elements/${slug}/${slug}.tsx`);
  if (!readFileSync(source, "utf8").includes(`export const ${composant} =`)) {
    throw new Error(
      `elements/${slug}/${slug}.tsx doit exporter « export const ${composant} = »`,
    );
  }

  const pleinCadre = champs.largeur === "plein-cadre";
  const duree = entier(champs.duree, "duree", slug);

  return {
    slug,
    nom: champs.nom,
    categorie: champs.categorie,
    tags: champs.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    description: champs.description,
    duree,
    fps: champs.fps ? entier(champs.fps, "fps", slug) : 30,
    loopable: champs.loopable === "oui",
    dimensions: pleinCadre
      ? null
      : {
          width: entier(champs.largeur, "largeur", slug),
          height: entier(champs.hauteur, "hauteur", slug),
        },
    mode,
    fondApercu: champs.fond_apercu ?? "#f4efe6",
    imageAffiche: champs.image_affiche
      ? Math.min(
          champs.image_affiche === "0"
            ? 0
            : entier(champs.image_affiche, "image_affiche", slug),
          duree - 1,
        )
      : Math.floor(duree / 2),
    formatApercu: taille(champs.format_apercu ?? "1080x1920", slug),
    propsInitiales: champs.props_initiales
      ? JSON.parse(champs.props_initiales)
      : null,
    dependances: champs.dependances
      ? champs.dependances
          .split(",")
          .map((nom) => nom.trim())
          .filter(Boolean)
      : [],
    medias: lireMedias(champs.medias, slug),
    sons: champs.sons
      ? champs.sons
          .split(",")
          .map((nom) => nom.trim())
          .filter(Boolean)
      : [],
    composant,
    corps: bloc[2].trim(),
  };
};

export const CATEGORIE_SONS = "Sons";

export const lireToutesLesFiches = () => {
  const fiches = readdirSync(DOSSIER, { withFileTypes: true })
    .filter((entree) => entree.isDirectory())
    .map((entree) => entree.name)
    .sort()
    .map(lireFiche);
  // Chaque son conseillé doit être un effet de la catégorie Sons.
  for (const fiche of fiches) {
    for (const son of fiche.sons) {
      if (!fiches.some((f) => f.slug === son && f.categorie === CATEGORIE_SONS)) {
        throw new Error(
          `${fiche.slug}/effect.md : « sons » cite « ${son} », qui n'est pas un effet de la catégorie ${CATEGORIE_SONS}`,
        );
      }
    }
  }
  return fiches;
};

// Un média du dossier medias/ (éventuellement dans un sous-dossier, comme medias/sons/)
// est installé directement dans public/<slug>/ du projet.
const cheminInstalle = (slug: string, fichier: string) =>
  `${slug}/${path.basename(fichier)}`;

const ENTETE =
  "// Fichier généré par `npm run sync` à partir des fiches effect.md. Ne pas modifier à la main.\n";

export const synchroniser = () => {
  const fiches = lireToutesLesFiches();
  const siteUrl = adresseDuSite();

  const definitions = fiches.map((fiche) => ({
    slug: fiche.slug,
    displayName: fiche.nom,
    category: fiche.categorie,
    tags: fiche.tags,
    description: fiche.description,
    loopable: fiche.loopable,
    width: fiche.formatApercu.width,
    height: fiche.formatApercu.height,
    fps: fiche.fps,
    durationInFrames: fiche.duree,
    posterFrame: fiche.imageAffiche,
    previewBackground: fiche.fondApercu,
    dimensions: fiche.dimensions,
    installationMode: fiche.mode,
    initialProps: fiche.propsInitiales,
    // À l'installation, chaque média d'exemple est téléchargé dans public/<slug>/ du projet
    // et branché sur son réglage (staticFile) : il suffit ensuite de le remplacer.
    installationProps:
      Object.keys(fiche.medias).length === 0
        ? null
        : Object.fromEntries(
            Object.entries(fiche.medias).map(([reglage, fichier]) => [
              reglage,
              { __remotion_element_asset: cheminInstalle(fiche.slug, fichier) },
            ]),
          ),
    dependencies: fiche.dependances.map((name) => ({ name, version: null })),
    medias: fiche.medias,
    sons: fiche.sons,
    assets: Object.values(fiche.medias).map((fichier) => ({
      path: cheminInstalle(fiche.slug, fichier),
      type: "url" as const,
      url: `${siteUrl}/medias/${fichier}`,
    })),
  }));

  writeFileSync(
    "elements/registry.ts",
    `${ENTETE}import type {
  ComponentDimensions,
  ElementAsset,
  ElementDependency,
  ElementInitialProps,
  ElementInstallationMode,
} from "@remotion/studio-protocol";

export type ElementDefinition = {
  slug: string;
  displayName: string;
  category: string;
  tags: readonly string[];
  description: string;
  loopable: boolean;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  posterFrame: number;
  previewBackground: string;
  dimensions: ComponentDimensions | null;
  installationMode: ElementInstallationMode;
  initialProps: ElementInitialProps | null;
  installationProps: ElementInitialProps | null;
  dependencies: readonly ElementDependency[];
  medias: Readonly<Record<string, string>>;
  sons: readonly string[];
  assets: readonly ElementAsset[];
};

export const elements: readonly ElementDefinition[] = ${JSON.stringify(definitions, null, 2)};
`,
  );

  writeFileSync(
    "remotion/components.ts",
    `${ENTETE}import type React from "react";
${fiches.map((f) => `import { ${f.composant} } from "../elements/${f.slug}/${f.slug}";`).join("\n")}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const components: Record<string, React.ComponentType<any>> = {
${fiches.map((f) => `  "${f.slug}": ${f.composant},`).join("\n")}
};
`,
  );

  writeFileSync(
    "remotion/Root.tsx",
    `${ENTETE}import { Composition } from "remotion";
import { ElementPreview } from "./ElementPreview";

export const RemotionRoot = () => {
  return (
    <>
${definitions
  .map(
    (d) => `      <Composition
        id="${d.slug}"
        component={ElementPreview}
        width={${d.width}}
        height={${d.height}}
        fps={${d.fps}}
        durationInFrames={${d.durationInFrames}}
        defaultProps={{ slug: "${d.slug}" }}
      />`,
  )
  .join("\n")}
    </>
  );
};
`,
  );

  mkdirSync("public/previews", { recursive: true });
  for (const fiche of fiches) {
    const apercu = path.join(DOSSIER, fiche.slug, "preview.mp4");
    if (existsSync(apercu))
      copyFileSync(apercu, `public/previews/${fiche.slug}.mp4`);
    else
      console.warn(
        `Aperçu manquant : elements/${fiche.slug}/preview.mp4 (npm run render-previews)`,
      );
  }

  mkdirSync("public/medias", { recursive: true });
  for (const fichier of new Set(fiches.flatMap((f) => Object.values(f.medias)))) {
    mkdirSync(path.dirname(path.join("public/medias", fichier)), { recursive: true });
    copyFileSync(path.join(MEDIAS, fichier), path.join("public/medias", fichier));
  }

  ecrireCatalogue(fiches);

  if (
    existsSync("CLAUDE.md") &&
    existsSync("AGENTS.md") &&
    readFileSync("CLAUDE.md", "utf8") !== readFileSync("AGENTS.md", "utf8")
  ) {
    console.warn(
      "Attention : CLAUDE.md et AGENTS.md sont différents. Recopier le plus récent dans l'autre.",
    );
  }

  console.log(
    `${fiches.length} effet(s) synchronisé(s) : ${fiches.map((f) => f.slug).join(", ")}`,
  );
  return fiches;
};

if (import.meta.url === `file://${process.argv[1]}`) {
  synchroniser();
}
