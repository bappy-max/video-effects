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
  medias: Readonly<Record<string, string>>;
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
    "medias": {},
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
    "medias": {},
    "assets": []
  },
  {
    "slug": "fleche-dessinee",
    "displayName": "Flèche dessinée",
    "category": "Annotations",
    "tags": [
      "flèche",
      "pointer",
      "montrer",
      "dessin",
      "main levée",
      "feutre",
      "stylo",
      "annotation",
      "indiquer"
    ],
    "description": "Une flèche tracée à main levée qui se dessine puis reçoit sa pointe, pour montrer un détail à l'écran.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 30,
    "previewBackground": "#f4efe6",
    "dimensions": {
      "width": 420,
      "height": 260
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "medias": {},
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
    "medias": {},
    "assets": []
  },
  {
    "slug": "liste-cochee",
    "displayName": "Liste qui se coche",
    "category": "Textes",
    "tags": [
      "liste",
      "checklist",
      "coche",
      "cocher",
      "case",
      "étapes",
      "tâches",
      "à faire",
      "validé",
      "points"
    ],
    "description": "Une liste dont les lignes arrivent une à une et se cochent en vert au fur et à mesure.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 75,
    "previewBackground": "#f4efe6",
    "dimensions": {
      "width": 900,
      "height": 520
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
    "medias": {},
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
    "medias": {},
    "assets": []
  },
  {
    "slug": "notification-telephone",
    "displayName": "Notification de téléphone",
    "category": "Habillage",
    "tags": [
      "notification",
      "téléphone",
      "smartphone",
      "message",
      "alerte",
      "bannière",
      "virement",
      "paiement",
      "loyer",
      "sms"
    ],
    "description": "Une bannière de notification générique qui descend du haut avec un léger rebond, puis remonte.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 75,
    "posterFrame": 35,
    "previewBackground": "#4c010e",
    "dimensions": {
      "width": 960,
      "height": 220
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
    "medias": {},
    "assets": []
  },
  {
    "slug": "surligneur",
    "displayName": "Surligneur",
    "category": "Annotations",
    "tags": [
      "surligner",
      "surligneur",
      "fluo",
      "stabilo",
      "marqueur",
      "mettre en avant",
      "phrase",
      "document",
      "texte"
    ],
    "description": "Un coup de surligneur fluo qui passe de gauche à droite sous une phrase ou un mot.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 30,
    "previewBackground": "#f4efe6",
    "dimensions": {
      "width": 600,
      "height": 90
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "medias": {},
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
    "medias": {},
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
    "medias": {},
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
    "medias": {},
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
    "medias": {},
    "assets": []
  },
  {
    "slug": "video-carte-arrondie",
    "displayName": "Vidéo dans une carte arrondie",
    "category": "Vidéo",
    "tags": [
      "vidéo",
      "carte",
      "cadre",
      "coins arrondis",
      "vignette",
      "image dans l'image",
      "fond uni",
      "reel",
      "tiktok"
    ],
    "description": "Une vidéo posée dans une carte aux coins arrondis, à placer sur un fond uni entre deux lignes de texte.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 45,
    "previewBackground": "#4c010e",
    "dimensions": {
      "width": 720,
      "height": 560
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoUrl": {
        "__remotion_element_asset": "video-carte-arrondie/exemple-video-1.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoUrl": "exemple-video-1.mp4"
    },
    "assets": [
      {
        "path": "video-carte-arrondie/exemple-video-1.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-1.mp4"
      }
    ]
  }
];
