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
    "slug": "arret-sur-image-craie",
    "displayName": "Arrêt sur image et contour à la craie",
    "category": "Vidéo",
    "tags": [
      "arrêt sur image",
      "freeze",
      "figer",
      "détourage",
      "contour",
      "craie",
      "autocollant",
      "sticker",
      "présentation",
      "noir et blanc"
    ],
    "description": "La vidéo se fige, le fond passe en noir et blanc et le sujet détouré reste en couleur, entouré d'un trait de craie blanche.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 75,
    "posterFrame": 45,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoUrl": {
        "__remotion_element_asset": "arret-sur-image-craie/exemple-personne.mp4"
      },
      "sujetUrl": {
        "__remotion_element_asset": "arret-sur-image-craie/exemple-personne-detouree.png"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoUrl": "exemple-personne.mp4",
      "sujetUrl": "exemple-personne-detouree.png"
    },
    "assets": [
      {
        "path": "arret-sur-image-craie/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      },
      {
        "path": "arret-sur-image-craie/exemple-personne-detouree.png",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne-detouree.png"
      }
    ]
  },
  {
    "slug": "calque-transparent-defile",
    "displayName": "Calque transparent qui défile",
    "category": "Vidéo",
    "tags": [
      "double exposition",
      "transparence",
      "superposition",
      "calque",
      "défilement",
      "scroll",
      "fil",
      "écran",
      "fondu",
      "ambiance"
    ],
    "description": "Une seconde vidéo à demi transparente glisse vers le haut par-dessus la première, comme un écran qu'on fait défiler.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 45,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoUrl": {
        "__remotion_element_asset": "calque-transparent-defile/exemple-personne.mp4"
      },
      "calqueUrl": {
        "__remotion_element_asset": "calque-transparent-defile/exemple-fil-defilant.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoUrl": "exemple-personne.mp4",
      "calqueUrl": "exemple-fil-defilant.mp4"
    },
    "assets": [
      {
        "path": "calque-transparent-defile/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      },
      {
        "path": "calque-transparent-defile/exemple-fil-defilant.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-fil-defilant.mp4"
      }
    ]
  },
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
    "slug": "curseur-clic",
    "displayName": "Curseur qui clique",
    "category": "Annotations",
    "tags": [
      "curseur",
      "clic",
      "cliquer",
      "main",
      "souris",
      "pointeur",
      "bouton",
      "lien",
      "interface",
      "tutoriel"
    ],
    "description": "Une petite main (ou une flèche de souris) arrive en glissant, clique, et un cercle s'élargit au point du clic.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 18,
    "previewBackground": "#7d8a96",
    "dimensions": {
      "width": 160,
      "height": 180
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "medias": {},
    "assets": []
  },
  {
    "slug": "dechirure-entre-videos",
    "displayName": "Déchirure entre deux vidéos",
    "category": "Transitions",
    "tags": [
      "transition",
      "papier déchiré",
      "déchirure",
      "collage",
      "morceaux",
      "vieux film",
      "noir et blanc",
      "grain",
      "rayures",
      "deux vidéos"
    ],
    "description": "La première vidéo se fige, se fend et part en trois morceaux de papier déchiré qui révèlent la seconde, en option façon vieux film.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 25,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoAUrl": {
        "__remotion_element_asset": "dechirure-entre-videos/exemple-video-2.mp4"
      },
      "videoBUrl": {
        "__remotion_element_asset": "dechirure-entre-videos/exemple-personne.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoAUrl": "exemple-video-2.mp4",
      "videoBUrl": "exemple-personne.mp4"
    },
    "assets": [
      {
        "path": "dechirure-entre-videos/exemple-video-2.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-2.mp4"
      },
      {
        "path": "dechirure-entre-videos/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      }
    ]
  },
  {
    "slug": "ecran-partage-trois-bandes",
    "displayName": "Écran partagé en trois bandes",
    "category": "Vidéo",
    "tags": [
      "écran partagé",
      "split screen",
      "trois vidéos",
      "bandes",
      "mosaïque",
      "montage",
      "plusieurs plans",
      "comparaison"
    ],
    "description": "Trois vidéos empilées en bandes horizontales, qui glissent l'une après l'autre depuis les côtés.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 45,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "video1Url": {
        "__remotion_element_asset": "ecran-partage-trois-bandes/exemple-video-1.mp4"
      },
      "video2Url": {
        "__remotion_element_asset": "ecran-partage-trois-bandes/exemple-personne.mp4"
      },
      "video3Url": {
        "__remotion_element_asset": "ecran-partage-trois-bandes/exemple-video-3.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "video1Url": "exemple-video-1.mp4",
      "video2Url": "exemple-personne.mp4",
      "video3Url": "exemple-video-3.mp4"
    },
    "assets": [
      {
        "path": "ecran-partage-trois-bandes/exemple-video-1.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-1.mp4"
      },
      {
        "path": "ecran-partage-trois-bandes/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      },
      {
        "path": "ecran-partage-trois-bandes/exemple-video-3.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-3.mp4"
      }
    ]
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
    "slug": "look-film-ancien",
    "displayName": "Look film ancien",
    "category": "Vidéo",
    "tags": [
      "vieux film",
      "film ancien",
      "pellicule",
      "rétro",
      "vintage",
      "noir et blanc",
      "sépia",
      "grain",
      "rayures",
      "souvenir",
      "flash-back"
    ],
    "description": "Donne à une vidéo l'aspect d'une vieille pellicule : noir et blanc ou sépia, grain, rayures, poussières, coins sombres et image qui sautille.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 45,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoUrl": {
        "__remotion_element_asset": "look-film-ancien/exemple-personne.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoUrl": "exemple-personne.mp4"
    },
    "assets": [
      {
        "path": "look-film-ancien/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      }
    ]
  },
  {
    "slug": "mot-derriere-sujet",
    "displayName": "Mot derrière un sujet détouré",
    "category": "Textes",
    "tags": [
      "texte derrière",
      "détourage",
      "collage",
      "sujet",
      "personne",
      "photo détourée",
      "profondeur",
      "mot géant",
      "titre",
      "magazine"
    ],
    "description": "Un sujet détouré posé en bas de l'écran, un mot géant qui apparaît derrière lui et un petit texte devant.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 30,
    "previewBackground": "#fbf3d5",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "photoUrl": {
        "__remotion_element_asset": "mot-derriere-sujet/exemple-personne-detouree.png"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/google-fonts",
        "version": null
      }
    ],
    "medias": {
      "photoUrl": "exemple-personne-detouree.png"
    },
    "assets": [
      {
        "path": "mot-derriere-sujet/exemple-personne-detouree.png",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne-detouree.png"
      }
    ]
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
