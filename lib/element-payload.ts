import { createElementPayload } from "@remotion/studio-protocol";
import { elements } from "../elements/registry";

// Les effets de cette catégorie sont installés comme styles de sous-titres.
export const CATEGORIE_SOUS_TITRES = "Sous-titres";
export const CATEGORIE_SONS = "Sons";

const sources = import.meta.glob<string>("../elements/*/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const catalog = elements.map((definition) => {
  const sourceCode =
    sources[`../elements/${definition.slug}/${definition.slug}.tsx`];

  if (!sourceCode) {
    throw new Error(`Source manquante pour l'effet : ${definition.slug}`);
  }

  const payload = createElementPayload({
    slug: definition.slug,
    displayName: definition.displayName,
    sourceCode,
    dimensions: definition.dimensions,
    durationInFrames: definition.durationInFrames,
    installationMode: definition.installationMode,
    isCaptionStyle: definition.category === CATEGORIE_SOUS_TITRES,
    dependencies: definition.dependencies,
    assets: definition.assets,
    initialProps:
      definition.installationProps === null
        ? definition.initialProps
        : { ...definition.initialProps, ...definition.installationProps },
  });

  return { definition, sourceCode, payload };
});

export type CatalogEntry = (typeof catalog)[number];
