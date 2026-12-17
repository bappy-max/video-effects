// Fichier généré par `npm run sync` à partir des fiches effect.md. Ne pas modifier à la main.
import type {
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
  assets: readonly ElementAsset[];
};

export const elements: readonly ElementDefinition[] = [
  {
    "slug": "compteur-anime",
    "displayName": "Compteur animé",
    "category": "Chiffres",
    "tags": [
      "chiffre",
      "compteur",
      "nombre",
      "montant",
      "prix",
      "statistique"
    ],
    "description": "Un nombre qui défile de sa valeur de départ à sa valeur finale, avec un texte avant et après (€, %, m²…).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 75,
    "previewBackground": "#f4efe6",
    "dimensions": {
      "width": 900,
      "height": 260
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "assets": []
  },
  {
    "slug": "titre-machine-a-ecrire",
    "displayName": "Titre machine à écrire",
    "category": "Textes",
    "tags": [
      "titre",
      "texte",
      "machine à écrire",
      "dactylo",
      "frappe",
      "lettre par lettre",
      "curseur",
      "typewriter"
    ],
    "description": "Un titre qui s'écrit lettre par lettre, façon machine à écrire, avec un curseur qui clignote à la fin.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 70,
    "previewBackground": "#f4efe6",
    "dimensions": {
      "width": 960,
      "height": 300
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "assets": []
  }
];
