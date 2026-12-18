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
    "slug": "autocollant-photo",
    "displayName": "Autocollant photo",
    "category": "Annotations",
    "tags": [
      "autocollant",
      "sticker",
      "photo détourée",
      "image",
      "objet",
      "découpé",
      "bord blanc",
      "flotter",
      "titre",
      "décoration"
    ],
    "description": "Une image détourée surgit avec un bord blanc d'autocollant et une ombre, un petit titre manuscrit dessous, puis flotte doucement.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 30,
    "previewBackground": "#2f3b52",
    "dimensions": {
      "width": 460,
      "height": 520
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "photoUrl": {
        "__remotion_element_asset": "autocollant-photo/exemple-objet-detoure.png"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/google-fonts",
        "version": null
      }
    ],
    "medias": {
      "photoUrl": "exemple-objet-detoure.png"
    },
    "assets": [
      {
        "path": "autocollant-photo/exemple-objet-detoure.png",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-objet-detoure.png"
      }
    ]
  },
  {
    "slug": "autocollants-surgissent",
    "displayName": "Autocollants qui surgissent",
    "category": "Annotations",
    "tags": [
      "autocollants",
      "stickers",
      "étoiles",
      "cœurs",
      "étoiles de mer",
      "décoration",
      "pop",
      "mignon",
      "accent",
      "mot"
    ],
    "description": "Des étoiles, des cœurs ou des étoiles de mer surgissent un par un autour d'un mot, puis frétillent par petits à-coups.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 25,
    "previewBackground": "#6d7f99",
    "dimensions": {
      "width": 820,
      "height": 440
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "medias": {},
    "assets": []
  },
  {
    "slug": "bande-video-fond-noir",
    "displayName": "Bande vidéo sur fond noir",
    "category": "Vidéo",
    "tags": [
      "bande",
      "format cinéma",
      "letterbox",
      "panoramique",
      "fond noir",
      "vidéo",
      "cinématographique",
      "texte autour",
      "rideau"
    ],
    "description": "La vidéo s'ouvre en bande horizontale au milieu d'un écran noir, façon format cinéma, en laissant de la place au texte au-dessus et en dessous.",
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
        "__remotion_element_asset": "bande-video-fond-noir/exemple-personne.mp4"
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
        "path": "bande-video-fond-noir/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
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
    "slug": "dechirure-verticale",
    "displayName": "Déchirure verticale qui s'ouvre",
    "category": "Transitions",
    "tags": [
      "transition",
      "déchirure",
      "papier déchiré",
      "fente",
      "ouvrir",
      "révéler",
      "collage",
      "deux vidéos",
      "noir et blanc"
    ],
    "description": "Une fente déchirée s'ouvre au milieu de la vidéo ; ses deux moitiés aux bords de papier blanc s'écartent et révèlent la seconde vidéo.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 28,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoAUrl": {
        "__remotion_element_asset": "dechirure-verticale/exemple-video-3.mp4"
      },
      "videoBUrl": {
        "__remotion_element_asset": "dechirure-verticale/exemple-personne.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoAUrl": "exemple-video-3.mp4",
      "videoBUrl": "exemple-personne.mp4"
    },
    "assets": [
      {
        "path": "dechirure-verticale/exemple-video-3.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-3.mp4"
      },
      {
        "path": "dechirure-verticale/exemple-personne.mp4",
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
    "slug": "etiquette-statut",
    "displayName": "Étiquette de statut",
    "category": "Habillage",
    "tags": [
      "étiquette",
      "statut",
      "payé",
      "vu",
      "envoyé",
      "validé",
      "coche",
      "badge",
      "confirmation",
      "message"
    ],
    "description": "Une étiquette blanche surgit avec un rebond, son icône (coche, croix, horloge, envoi) se dessine devant un mot court.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 20,
    "previewBackground": "#3d4f63",
    "dimensions": {
      "width": 480,
      "height": 180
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
    "slug": "fond-papier-froisse",
    "displayName": "Fond papier froissé",
    "category": "Fonds",
    "tags": [
      "fond",
      "papier",
      "froissé",
      "chiffonné",
      "texture",
      "plis",
      "relief",
      "collage",
      "artisanal",
      "bleu"
    ],
    "description": "Un fond plein cadre de papier chiffonné, avec ses plis et ses ombres, fabriqué en code et de la couleur voulue.",
    "loopable": true,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 0,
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
    "slug": "mot-paillettes",
    "displayName": "Mot qui apparaît dans des paillettes",
    "category": "Textes",
    "tags": [
      "paillettes",
      "étincelles",
      "scintillement",
      "magie",
      "rêve",
      "apparition",
      "mot",
      "brillant",
      "flash"
    ],
    "description": "Un flash blanc, une gerbe de paillettes qui s'éteint, et le mot sort du flou à sa place.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 6,
    "previewBackground": "#4a5b78",
    "dimensions": {
      "width": 900,
      "height": 260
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
    "slug": "papier-qui-se-deplie",
    "displayName": "Papier froissé qui se déplie",
    "category": "Transitions",
    "tags": [
      "transition",
      "papier",
      "froissé",
      "boule",
      "déplier",
      "page blanche",
      "collage",
      "recouvrir",
      "fondu au blanc"
    ],
    "description": "Une boule de papier froissé arrive, grossit et se déplie jusqu'à recouvrir l'écran d'une page blanche.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 6,
    "previewBackground": "#5f8a6a",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [],
    "medias": {},
    "assets": []
  },
  {
    "slug": "pile-documents",
    "displayName": "Pile de documents qui s'accumulent",
    "category": "Habillage",
    "tags": [
      "documents",
      "papiers",
      "pile",
      "accumulation",
      "quittances",
      "factures",
      "relances",
      "paperasse",
      "administratif",
      "cartes"
    ],
    "description": "Des documents blancs arrivent un à un de chaque côté, en biais, et s'empilent jusqu'à recouvrir l'écran.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 40,
    "previewBackground": "#c47a5a",
    "dimensions": {
      "width": 900,
      "height": 1200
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
    "slug": "sous-titres-multicolores",
    "displayName": "Sous-titres mot à mot multicolores",
    "category": "Sous-titres",
    "tags": [
      "sous-titres",
      "mot à mot",
      "karaoké",
      "texte",
      "multicolore",
      "manuscrit",
      "reel",
      "tiktok",
      "dynamique",
      "voix off"
    ],
    "description": "Un mot à la fois au centre de l'écran, en grosses lettres larges, avec des mots en couleur et des mots manuscrits pour le rythme.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 40,
    "previewBackground": "#3b3f4a",
    "dimensions": {
      "width": 1000,
      "height": 240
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
    "slug": "telephone-video",
    "displayName": "Téléphone avec une vidéo dans l'écran",
    "category": "Vidéo",
    "tags": [
      "téléphone",
      "smartphone",
      "maquette",
      "mockup",
      "écran",
      "vidéo",
      "écran verrouillé",
      "heure",
      "application",
      "story"
    ],
    "description": "Un téléphone générique surgit, montre d'abord un écran verrouillé avec l'heure, puis la vidéo s'affiche dans son écran.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 75,
    "posterFrame": 50,
    "previewBackground": "#a9c6f0",
    "dimensions": {
      "width": 420,
      "height": 860
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoUrl": {
        "__remotion_element_asset": "telephone-video/exemple-personne.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      },
      {
        "name": "@remotion/google-fonts",
        "version": null
      }
    ],
    "medias": {
      "videoUrl": "exemple-personne.mp4"
    },
    "assets": [
      {
        "path": "telephone-video/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      }
    ]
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
    "slug": "texte-en-arc",
    "displayName": "Texte en arc qui défile",
    "category": "Textes",
    "tags": [
      "arc",
      "courbe",
      "texte courbé",
      "défilement",
      "glisser",
      "bandeau",
      "phrase",
      "serif",
      "mouvement"
    ],
    "description": "Une phrase posée sur une courbe glisse d'un bord à l'autre de l'écran, comme un bandeau arrondi.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 22,
    "previewBackground": "#5a5550",
    "dimensions": {
      "width": 1000,
      "height": 360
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
    "slug": "titre-geant-plein-ecran",
    "displayName": "Titre géant plein écran",
    "category": "Textes",
    "tags": [
      "titre",
      "géant",
      "plein écran",
      "gros texte",
      "chiffre",
      "impact",
      "lignes",
      "empilé",
      "affiche",
      "accroche"
    ],
    "description": "Un titre en lettres énormes dont chaque ligne est étirée pour occuper toute la largeur de l'écran, les lignes tombant une à une.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 30,
    "previewBackground": "#6b4a3a",
    "dimensions": {
      "width": 1000,
      "height": 920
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
    "slug": "transition-tourbillon",
    "displayName": "Transition tourbillon flou",
    "category": "Transitions",
    "tags": [
      "transition",
      "tourbillon",
      "rotation",
      "flou",
      "flou de mouvement",
      "whip",
      "dynamique",
      "enchaînement",
      "deux vidéos"
    ],
    "description": "La première vidéo tourne, grossit et se brouille de plus en plus vite, puis la seconde arrive en finissant le tour et redevient nette.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 45,
    "posterFrame": 24,
    "previewBackground": "#f4efe6",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "videoAUrl": {
        "__remotion_element_asset": "transition-tourbillon/exemple-video-1.mp4"
      },
      "videoBUrl": {
        "__remotion_element_asset": "transition-tourbillon/exemple-personne.mp4"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "videoAUrl": "exemple-video-1.mp4",
      "videoBUrl": "exemple-personne.mp4"
    },
    "assets": [
      {
        "path": "transition-tourbillon/exemple-video-1.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-1.mp4"
      },
      {
        "path": "transition-tourbillon/exemple-personne.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-personne.mp4"
      }
    ]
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
