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
    "slug": "entourage-au-feutre",
    "displayName": "Entourage au feutre",
    "category": "Annotations",
    "tags": [
      "cercle",
      "entourer",
      "feutre",
      "stylo",
      "dessin",
      "main levée",
      "surligner",
      "annotation",
      "date"
    ],
    "description": "Un cercle tracé à main levée, en deux tours de feutre, qui se dessine autour d'un mot, d'une date ou d'un détail.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 30,
    "previewBackground": "#f4efe6",
    "dimensions": {
      "width": 520,
      "height": 220
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "assets": []
  },
  {
    "slug": "fond-motif",
    "displayName": "Fond à motif",
    "category": "Fonds",
    "tags": [
      "fond",
      "rayures",
      "pois",
      "motif",
      "arrière-plan",
      "papier",
      "pastel",
      "boucle"
    ],
    "description": "Un fond plein cadre à rayures verticales ou à pois en quinconce, immobile ou qui défile doucement.",
    "loopable": true,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 30,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "assets": []
  },
  {
    "slug": "mot-fort-annotation",
    "displayName": "Mot fort et annotation manuscrite",
    "category": "Textes",
    "tags": [
      "titre",
      "mot",
      "chiffre",
      "manuscrit",
      "annotation",
      "calligraphie",
      "emphase",
      "reel",
      "tiktok"
    ],
    "description": "Un mot ou un chiffre très gras qui apparaît d'un coup, puis un petit mot manuscrit qui s'accroche en biais en dessous.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 30,
    "previewBackground": "#4c010e",
    "dimensions": {
      "width": 900,
      "height": 420
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [
      {
        "name": "@remotion/google-fonts",
        "version": null
      }
    ],
    "assets": []
  },
  {
    "slug": "texte-empile-mot-a-mot",
    "displayName": "Texte qui s'empile mot à mot",
    "category": "Textes",
    "tags": [
      "texte",
      "mot à mot",
      "phrase",
      "empilement",
      "manuscrit",
      "citation",
      "accroche",
      "reel",
      "tiktok"
    ],
    "description": "Une phrase qui se construit mot après mot sur plusieurs lignes, en mêlant lettres grasses et mots manuscrits.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 50,
    "previewBackground": "#4c010e",
    "dimensions": {
      "width": 900,
      "height": 560
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [
      {
        "name": "@remotion/google-fonts",
        "version": null
      }
    ],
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
  },
  {
    "slug": "traits-accent",
    "displayName": "Traits d'accent",
    "category": "Annotations",
    "tags": [
      "accent",
      "traits",
      "éclat",
      "emphase",
      "chiffre",
      "surprise",
      "dessin",
      "bande dessinée"
    ],
    "description": "Quatre petits traits en éventail, dessinés à la main, qui font « claquer » le mot ou le chiffre placé à côté.",
    "loopable": true,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 10,
    "previewBackground": "#4c010e",
    "dimensions": {
      "width": 260,
      "height": 260
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "assets": []
  },
  {
    "slug": "transition-papier-dechire",
    "displayName": "Transition papier déchiré",
    "category": "Transitions",
    "tags": [
      "transition",
      "papier",
      "déchirure",
      "déchiré",
      "révélation",
      "collage",
      "image par image"
    ],
    "description": "Une feuille de couleur qui se fissure puis se déchire en trois morceaux qui s'envolent, révélant l'image en dessous.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 19,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "assets": []
  }
];
