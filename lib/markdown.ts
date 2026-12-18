import {
  CATEGORIE_SONS,
  CATEGORIE_SOUS_TITRES,
  type CatalogEntry,
} from "./element-payload";
import { getFicheBody } from "./fiche";
import { withBase } from "./base";

const codeBlock = (language: string, content: string) => {
  const fence = "`".repeat(
    Math.max(
      3,
      ...Array.from(content.matchAll(/`+/g), ([match]) => match.length + 1),
    ),
  );
  return `${fence}${language}\n${content}\n${fence}`;
};

// React Router prérend chaque page avec une requête vers localhost :
// sans SITE_URL, l'adresse publique de la page est inconnue au build.
export const getElementPageUrl = ({
  slug,
  requestUrl,
}: {
  slug: string;
  requestUrl: string;
}) => {
  // SITE_URL contient le sous-dossier éventuel : https://moi.github.io/video-effects
  if (process.env.SITE_URL) {
    return `${process.env.SITE_URL.replace(/\/$/, "")}/elements/${slug}`;
  }
  if (import.meta.env.PROD && new URL(requestUrl).hostname === "localhost") {
    return null;
  }
  return new URL(withBase(`elements/${slug}`), requestUrl).href;
};

export const getElementMarkdown = ({
  entry: { definition, sourceCode, payload },
  pageUrl,
}: {
  entry: CatalogEntry;
  pageUrl: string | null;
}) => {
  const remotionDependencies = definition.dependencies.filter(
    ({ version }) => version === null,
  );
  const otherDependencies = definition.dependencies.filter(
    ({ version }) => version !== null,
  );
  const installationCommands = [
    ...(remotionDependencies.length === 0
      ? []
      : [
          `npx remotion add ${remotionDependencies.map(({ name }) => name).join(" ")}`,
        ]),
    ...(otherDependencies.length === 0
      ? []
      : [
          `npm install --save-exact ${otherDependencies.map(({ name, version }) => `${name}@${version}`).join(" ")}`,
        ]),
  ];

  return [
    `Page de l'effet : ${pageUrl ?? `/elements/${definition.slug}`}`,
    "[Tous les effets](../llms.txt)",
    getFicheBody(definition.slug),
    "## Fiche technique",
    [
      `- Catégorie : ${definition.category}`,
      `- Tags : ${definition.tags.join(", ")}`,
      `- Durée par défaut : ${definition.durationInFrames} images (${(definition.durationInFrames / definition.fps).toLocaleString("fr-FR")} s à ${definition.fps} i/s)`,
      `- Loopable : ${definition.loopable ? "oui" : "non"}`,
      `- Dimensions : ${definition.dimensions === null ? "plein cadre (s'adapte à la composition)" : `${definition.dimensions.width} × ${definition.dimensions.height}`}`,
    ].join("\n"),
    "## Installation",
    "Installer l'effet dans une composition d'un projet Remotion :",
    codeBlock(
      "sh",
      `npx remotion elements use ${pageUrl ?? "<url>"} --composition <composition-id> --yes`,
    ),
    `${pageUrl === null ? `Remplacer \`<url>\` par l'adresse complète de la page \`/elements/${definition.slug}\` (l'adresse de ce document sans \`.md\`). ` : ""}Remplacer \`<composition-id>\` par l'identifiant de la composition. La commande installe les dépendances, copie le code dans le projet et ajoute l'effet à la composition. Voir [\`npx remotion elements use\`](https://www.remotion.dev/docs/cli/elements/use.md).`,
    ...(definition.sons.length === 0
      ? []
      : [
          "## Sons conseillés",
          `Bruitages de la bibliothèque qui vont avec cet effet (catégorie Sons) : ${definition.sons.map((son) => `[\`${son}\`](${son}.md)`).join(", ")}. Les installer comme un effet et les poser sur l'image de l'action.`,
        ]),
    ...(Object.keys(definition.medias).length === 0
      ? []
      : definition.category === CATEGORIE_SONS
        ? [
            "## Fichier son",
            `La commande d'installation télécharge le fichier son dans \`public/${definition.slug}/\` du projet et le branche sur l'effet. C'est le bruitage lui-même : **le garder**. On peut aussi mettre un autre son dans le réglage (\`staticFile("mon-son.mp3")\` pour un fichier du dossier \`public/\`).`,
            Object.entries(definition.medias)
              .map(([reglage, fichier]) => {
                const asset = definition.assets.find(
                  ({ path }) => path === `${definition.slug}/${fichier.split("/").pop()}`,
                );
                const adresse = asset?.type === "url" ? asset.url : fichier;
                return `- \`${reglage}\` : \`${fichier.split("/").pop()}\` (${adresse})`;
              })
              .join("\n"),
          ]
        : [
          "## Médias d'exemple",
          `Cet effet utilise une vidéo ou une image. La commande d'installation télécharge un fichier d'exemple dans \`public/${definition.slug}/\` du projet et le branche sur l'effet. **Le remplacer par son propre fichier** : changer le réglage (\`staticFile("mon-fichier.mp4")\` pour un fichier du dossier \`public/\`, ou une adresse https).`,
          Object.entries(definition.medias)
            .map(([reglage, fichier]) => {
              const asset = definition.assets.find(
                ({ path }) => path === `${definition.slug}/${fichier.split("/").pop()}`,
              );
              const adresse = asset?.type === "url" ? asset.url : fichier;
              return `- \`${reglage}\` : exemple \`${fichier}\` (${adresse})`;
            })
            .join("\n"),
        ]),
    "## Installation manuelle",
    `Enregistrer le code ci-dessous sous \`${definition.slug}.element.tsx\` dans le projet Remotion et importer le composant exporté.`,
    installationCommands.length === 0
      ? "Aucune dépendance en plus de React et Remotion."
      : codeBlock("sh", installationCommands.join("\n")),
    definition.installationMode === "wrapped"
      ? "Placer le composant dans une `<Sequence>` Remotion, avec la durée et les dimensions ci-dessus."
      : "Le composant gère sa propre séquence : lui passer directement `from` et `durationInFrames`, sans `<Sequence>` autour.",
    "## Métadonnées d'installation",
    codeBlock(
      "json",
      JSON.stringify(
        {
          slug: definition.slug,
          displayName: definition.displayName,
          fps: definition.fps,
          durationInFrames: payload.durationInFrames,
          dimensions: payload.element.dimensions,
          installationMode: definition.installationMode,
          isCaptionStyle: definition.category === CATEGORIE_SOUS_TITRES,
          initialProps: payload.element.initialProps,
          dependencies: payload.element.dependencies,
          assets: payload.element.assets,
        },
        null,
        2,
      ),
    ),
    "## Code source",
    codeBlock("tsx", sourceCode),
    "",
  ].join("\n\n");
};
