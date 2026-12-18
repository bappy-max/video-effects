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
  sons: readonly string[];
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
    "sons": [
      "son-photo"
    ],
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
    "sons": [
      "son-pop-doux"
    ],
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
    "sons": [
      "son-pop",
      "son-plink"
    ],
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
    "sons": [
      "son-whoosh-doux"
    ],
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
    "sons": [
      "son-swipe-papier"
    ],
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
    "sons": [
      "son-compteur",
      "son-tick"
    ],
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
    "sons": [
      "son-clic-souris"
    ],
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
    "sons": [
      "son-enveloppe"
    ],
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
    "sons": [
      "son-enveloppe",
      "son-whoosh-doux"
    ],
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
    "sons": [
      "son-whoosh"
    ],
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
    "sons": [
      "son-feutre"
    ],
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
    "sons": [
      "son-tampon",
      "son-pop-doux"
    ],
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
    "sons": [
      "son-feutre"
    ],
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
    "sons": [],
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
    "sons": [],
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
    "sons": [
      "son-pop-doux",
      "son-plink"
    ],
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
    "sons": [],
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
    "sons": [
      "son-whoosh-doux"
    ],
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
    "sons": [
      "son-impact",
      "son-feutre"
    ],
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
    "sons": [
      "son-chime"
    ],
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
    "sons": [
      "son-notif",
      "son-vibreur"
    ],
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
    "sons": [
      "son-froisse"
    ],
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
    "sons": [
      "son-feuille-glisse",
      "son-papier"
    ],
    "assets": []
  },
  {
    "slug": "son-achat",
    "displayName": "Achat validé",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "argent",
      "paiement",
      "abonnement",
      "payé",
      "payer",
      "achat",
      "validé"
    ],
    "description": "Bruitage : « cha-ching » d'achat façon appli/jeu : petits chocs brillants puis cloche claire qui résonne.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 0,
    "previewBackground": "#e9d79a",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-achat/achat.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/achat.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-achat/achat.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/achat.mp3"
      }
    ]
  },
  {
    "slug": "son-appel",
    "displayName": "Appel entrant",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "téléphone",
      "appel",
      "appelle",
      "entrant"
    ],
    "description": "Bruitage : téléphone qui sonne sur silencieux : vibrations longues d'1 s (0–1,1 s puis 2,0–3,1 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 102,
    "posterFrame": 0,
    "previewBackground": "#d8cdea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-appel/appel.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/appel.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-appel/appel.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/appel.mp3"
      }
    ]
  },
  {
    "slug": "son-bascule",
    "displayName": "Interrupteur",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "active",
      "activer",
      "désactiver",
      "option",
      "interrupteur"
    ],
    "description": "Bruitage : interrupteur d'interface court et net.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 8,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-bascule/bascule.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/bascule.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-bascule/bascule.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/bascule.mp3"
      }
    ]
  },
  {
    "slug": "son-boom",
    "displayName": "Boom",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "boom"
    ],
    "description": "Bruitage : boom grave et court.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 31,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-boom/boom.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/boom.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-boom/boom.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/boom.mp3"
      }
    ]
  },
  {
    "slug": "son-caisse",
    "displayName": "Caisse enregistreuse",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "argent",
      "encaisser",
      "rentre",
      "gagne",
      "bénéfice",
      "rentabilité",
      "caisse",
      "enregistreuse"
    ],
    "description": "Bruitage : caisse enregistreuse mécanique : déclic puis « ding » de cloche qui résonne.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 32,
    "posterFrame": 0,
    "previewBackground": "#e9d79a",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-caisse/caisse.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/caisse.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-caisse/caisse.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/caisse.mp3"
      }
    ]
  },
  {
    "slug": "son-chime",
    "displayName": "Carillon",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "positif",
      "carillon"
    ],
    "description": "Bruitage : carillon clair qui résonne.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 34,
    "posterFrame": 0,
    "previewBackground": "#c8e8d4",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-chime/chime.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/chime.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-chime/chime.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/chime.mp3"
      }
    ]
  },
  {
    "slug": "son-clavier",
    "displayName": "Clavier",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "écrire",
      "tape",
      "taper",
      "saisi",
      "recherche",
      "clavier"
    ],
    "description": "Bruitage : frappe très douce sur un clavier (deux rafales, pause à 1,4–1,9 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 113,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-clavier/clavier.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/clavier.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-clavier/clavier.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/clavier.mp3"
      }
    ]
  },
  {
    "slug": "son-cles",
    "displayName": "Clés",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "logement",
      "clés",
      "remise",
      "emménagement",
      "entrée dans les lieux"
    ],
    "description": "Bruitage : petits chocs métalliques très aigus et nets, sans doute un trousseau de clés (identifié à la mesure).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 18,
    "posterFrame": 0,
    "previewBackground": "#d6e4c8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-cles/cles.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/cles.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-cles/cles.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/cles.mp3"
      }
    ]
  },
  {
    "slug": "son-clic-doux",
    "displayName": "Clic doux",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "clique",
      "cliquer",
      "bouton",
      "choisir",
      "clic",
      "doux"
    ],
    "description": "Bruitage : clic d'interface très doux, grave et feutré.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 24,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-clic-doux/clic-doux.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/clic-doux.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-clic-doux/clic-doux.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/clic-doux.mp3"
      }
    ]
  },
  {
    "slug": "son-clic-souris",
    "displayName": "Clic de souris",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "clique",
      "cliquer",
      "souris",
      "clic"
    ],
    "description": "Bruitage : clic de souris sec et réaliste.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 9,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-clic-souris/clic-souris.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/clic-souris.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-clic-souris/clic-souris.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/clic-souris.mp3"
      }
    ]
  },
  {
    "slug": "son-coeur",
    "displayName": "Battement de cœur",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "stress",
      "angoisse",
      "peur",
      "inquiet",
      "suspense",
      "battement"
    ],
    "description": "Bruitage : battement de cœur réaliste en gros plan (« boum-boum »), 60 par minute ; harmoniques ajoutées (sinon inaudible sur téléphone).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 300,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-coeur/coeur.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/coeur.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-coeur/coeur.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/coeur.mp3"
      }
    ]
  },
  {
    "slug": "son-coin",
    "displayName": "Pièce",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "argent",
      "pièce"
    ],
    "description": "Bruitage : pièce : deux notes brèves.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 16,
    "posterFrame": 0,
    "previewBackground": "#e9d79a",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-coin/coin.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/coin.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-coin/coin.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/coin.mp3"
      }
    ]
  },
  {
    "slug": "son-compteur",
    "displayName": "Compteur rapide",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "temps",
      "compteur",
      "rapide"
    ],
    "description": "Bruitage : compteur numérique rapide, 16 clics réguliers par seconde.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 60,
    "posterFrame": 0,
    "previewBackground": "#dfe3e8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-compteur/compteur.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/compteur.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-compteur/compteur.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/compteur.mp3"
      }
    ]
  },
  {
    "slug": "son-ding",
    "displayName": "Ding",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "positif",
      "ding"
    ],
    "description": "Bruitage : ding qui résonne.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 43,
    "posterFrame": 0,
    "previewBackground": "#c8e8d4",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-ding/ding.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/ding.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-ding/ding.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/ding.mp3"
      }
    ]
  },
  {
    "slug": "son-enveloppe",
    "displayName": "Enveloppe qu'on déchire",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "courrier",
      "lettre",
      "relance",
      "recommandé",
      "mise en demeure",
      "enveloppe",
      "déchire"
    ],
    "description": "Bruitage : enveloppe cachetée qu'on manipule puis qu'on déchire (pic à 0,84 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-enveloppe/enveloppe.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/enveloppe.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-enveloppe/enveloppe.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/enveloppe.mp3"
      }
    ]
  },
  {
    "slug": "son-erreur",
    "displayName": "Erreur",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "négatif",
      "impayé",
      "retard",
      "refus",
      "erreur",
      "oubli",
      "litige",
      "incomplet",
      "rejet"
    ],
    "description": "Bruitage : erreur d'interface façon jeu : deux « bonk » graves (0 et 0,14 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 18,
    "posterFrame": 0,
    "previewBackground": "#f0c4c0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-erreur/erreur.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/erreur.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-erreur/erreur.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/erreur.mp3"
      }
    ]
  },
  {
    "slug": "son-feuille-glisse",
    "displayName": "Feuille qui glisse",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "quittance",
      "document",
      "justificatif",
      "contrat",
      "facture",
      "feuille",
      "glisse"
    ],
    "description": "Bruitage : feuille de papier épais qui glisse sur un bureau, régulier.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 27,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-feuille-glisse/feuille-glisse.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/feuille-glisse.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-feuille-glisse/feuille-glisse.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/feuille-glisse.mp3"
      }
    ]
  },
  {
    "slug": "son-feutre",
    "displayName": "Feutre",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "entourer",
      "souligner",
      "cocher",
      "barrer",
      "surligner",
      "feutre"
    ],
    "description": "Bruitage : feutre qui crisse sur le papier, en continu.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 26,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-feutre/feutre.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/feutre.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-feutre/feutre.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/feutre.mp3"
      }
    ]
  },
  {
    "slug": "son-froisse",
    "displayName": "Papier qu'on froisse",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "négatif",
      "poubelle",
      "jeté",
      "refus",
      "rejet",
      "papier",
      "froisse"
    ],
    "description": "Bruitage : papier qu'on froisse en boule, stylisé.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 54,
    "posterFrame": 0,
    "previewBackground": "#f0c4c0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-froisse/froisse.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/froisse.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-froisse/froisse.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/froisse.mp3"
      }
    ]
  },
  {
    "slug": "son-glass-shatter",
    "displayName": "Verre brisé",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "négatif",
      "cassé",
      "brisé",
      "verre"
    ],
    "description": "Bruitage : verre qui se brise.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 48,
    "posterFrame": 0,
    "previewBackground": "#f0c4c0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-glass-shatter/glass-shatter.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/glass-shatter.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-glass-shatter/glass-shatter.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/glass-shatter.mp3"
      }
    ]
  },
  {
    "slug": "son-horloge",
    "displayName": "Horloge",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "temps",
      "préavis",
      "délai",
      "échéance",
      "attend",
      "attente",
      "compte à rebours",
      "horloge"
    ],
    "description": "Bruitage : horloge murale douce, un tic par seconde (0, 1, 2, 3, 4 s, soit toutes les 30 images) ; souffle coupé entre les tics.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 133,
    "posterFrame": 0,
    "previewBackground": "#dfe3e8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-horloge/horloge.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/horloge.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-horloge/horloge.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/horloge.mp3"
      }
    ]
  },
  {
    "slug": "son-impact",
    "displayName": "Impact sourd",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "impact",
      "sourd"
    ],
    "description": "Bruitage : choc sourd et lourd.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 17,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-impact/impact.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/impact.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-impact/impact.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/impact.mp3"
      }
    ]
  },
  {
    "slug": "son-impact-boom",
    "displayName": "Impact boom",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "impact",
      "boom"
    ],
    "description": "Bruitage : impact grave et profond, façon bande-annonce ; harmoniques ajoutées pour le téléphone.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 53,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-impact-boom/impact-boom.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/impact-boom.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-impact-boom/impact-boom.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/impact-boom.mp3"
      }
    ]
  },
  {
    "slug": "son-impact-grave",
    "displayName": "Impact grave",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "impact",
      "grave"
    ],
    "description": "Bruitage : impact cinéma grave et profond, longue queue ; harmoniques ajoutées (sinon inaudible sur téléphone).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 69,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-impact-grave/impact-grave.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/impact-grave.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-impact-grave/impact-grave.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/impact-grave.mp3"
      }
    ]
  },
  {
    "slug": "son-imprimante",
    "displayName": "Imprimante",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "imprimer",
      "éditer",
      "édité",
      "quittance",
      "imprimante"
    ],
    "description": "Bruitage : machine de bureau en gros plan : moteur, puis cliquetis rapide de tête d'impression (0,8–1,2 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 76,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-imprimante/imprimante.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/imprimante.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-imprimante/imprimante.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/imprimante.mp3"
      }
    ]
  },
  {
    "slug": "son-key",
    "displayName": "Touche",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "touche"
    ],
    "description": "Bruitage : frappe d'une seule touche.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 2,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-key/key.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/key.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-key/key.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/key.mp3"
      }
    ]
  },
  {
    "slug": "son-marteau",
    "displayName": "Marteau",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "travaux",
      "artisan",
      "réparation",
      "rénovation",
      "bricolage",
      "chantier",
      "marteau"
    ],
    "description": "Bruitage : un coup de marteau léger, à une main.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 18,
    "posterFrame": 0,
    "previewBackground": "#f0d4b0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-marteau/marteau.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/marteau.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-marteau/marteau.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/marteau.mp3"
      }
    ]
  },
  {
    "slug": "son-montee",
    "displayName": "Montée de tension",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "montée"
    ],
    "description": "Bruitage : montée de tension qui s'arrête net à 1,3 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 41,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-montee/montee.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/montee.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-montee/montee.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/montee.mp3"
      }
    ]
  },
  {
    "slug": "son-notif",
    "displayName": "Notification",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "téléphone",
      "notif",
      "message",
      "rappel",
      "alerte",
      "mail",
      "notification"
    ],
    "description": "Bruitage : notification « premium », deux notes claires (sol, puis ré aigu) qui résonnent.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 38,
    "posterFrame": 0,
    "previewBackground": "#d8cdea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-notif/notif.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/notif.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-notif/notif.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/notif.mp3"
      }
    ]
  },
  {
    "slug": "son-page-tourne",
    "displayName": "Page qui tourne",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "page",
      "dossier",
      "feuillet",
      "annexe",
      "tourne"
    ],
    "description": "Bruitage : frottement de papier fort au début (0,1–0,4 s), plus discret ensuite.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 43,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-page-tourne/page-tourne.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/page-tourne.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-page-tourne/page-tourne.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/page-tourne.mp3"
      }
    ]
  },
  {
    "slug": "son-papier",
    "displayName": "Papier manipulé",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "dossier",
      "papiers",
      "paperasse",
      "papier",
      "manipulé"
    ],
    "description": "Bruitage : papier manipulé de près, deux gestes (0,2–0,6 s puis 1,1–1,2 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 38,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-papier/papier.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/papier.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-papier/papier.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/papier.mp3"
      }
    ]
  },
  {
    "slug": "son-perceuse",
    "displayName": "Perceuse",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "travaux",
      "percer",
      "chantier",
      "installation",
      "perceuse"
    ],
    "description": "Bruitage : perceuse : démarrage (0–0,35 s), perçage plein (0,35–1,3 s), arrêt.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 71,
    "posterFrame": 0,
    "previewBackground": "#f0d4b0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-perceuse/perceuse.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/perceuse.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-perceuse/perceuse.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/perceuse.mp3"
      }
    ]
  },
  {
    "slug": "son-photo",
    "displayName": "Appareil photo",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "téléphone",
      "photo",
      "photographier",
      "état des lieux",
      "preuve",
      "appareil"
    ],
    "description": "Bruitage : déclencheur d'appareil photo, rapide.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 9,
    "posterFrame": 0,
    "previewBackground": "#d8cdea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-photo/photo.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/photo.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-photo/photo.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/photo.mp3"
      }
    ]
  },
  {
    "slug": "son-pieces",
    "displayName": "Pièces qui tintent",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "argent",
      "économie",
      "épargne",
      "trésorerie",
      "pièces",
      "tintent"
    ],
    "description": "Bruitage : petite poignée de pièces qui tintent en continu (0,2–2,3 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 73,
    "posterFrame": 0,
    "previewBackground": "#e9d79a",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-pieces/pieces.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/pieces.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-pieces/pieces.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/pieces.mp3"
      }
    ]
  },
  {
    "slug": "son-plink",
    "displayName": "Plink",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "positif",
      "plink"
    ],
    "description": "Bruitage : petite note claire et brève.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 11,
    "posterFrame": 0,
    "previewBackground": "#c8e8d4",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-plink/plink.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/plink.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-plink/plink.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/plink.mp3"
      }
    ]
  },
  {
    "slug": "son-pop",
    "displayName": "Pop",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface"
    ],
    "description": "Bruitage : pop bref.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 5,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-pop/pop.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/pop.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-pop/pop.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/pop.mp3"
      }
    ]
  },
  {
    "slug": "son-pop-back",
    "displayName": "Pop qui repart",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "repart"
    ],
    "description": "Bruitage : pop qui se retire, fin en disparition.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 30,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-pop-back/pop-back.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/pop-back.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-pop-back/pop-back.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/pop-back.mp3"
      }
    ]
  },
  {
    "slug": "son-pop-doux",
    "displayName": "Pop doux",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "interface",
      "doux"
    ],
    "description": "Bruitage : petit « po-pop » d'interface, doux et satisfaisant.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 11,
    "posterFrame": 0,
    "previewBackground": "#c9d8f0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-pop-doux/pop-doux.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/pop-doux.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-pop-doux/pop-doux.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/pop-doux.mp3"
      }
    ]
  },
  {
    "slug": "son-porte",
    "displayName": "Porte",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "logement",
      "porte",
      "déménagement",
      "départ",
      "quitté",
      "arrive",
      "entre"
    ],
    "description": "Bruitage : porte en bois : ouverture (0–0,5 s), passage discret, fermeture qui claque à 3,4 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 132,
    "posterFrame": 0,
    "previewBackground": "#d6e4c8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-porte/porte.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/porte.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-porte/porte.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/porte.mp3"
      }
    ]
  },
  {
    "slug": "son-riser",
    "displayName": "Montée longue",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "montée",
      "longue"
    ],
    "description": "Bruitage : montée de tension de 2,6 s qui grimpe jusqu'au bout.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 77,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-riser/riser.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/riser.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-riser/riser.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/riser.mp3"
      }
    ]
  },
  {
    "slug": "son-riser-court",
    "displayName": "Montée courte",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "tension",
      "montée",
      "courte"
    ],
    "description": "Bruitage : montée courte d'1,2 s, souffle et son qui grimpent.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 37,
    "posterFrame": 0,
    "previewBackground": "#3a3f4b",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-riser-court/riser-court.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/riser-court.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-riser-court/riser-court.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/riser-court.mp3"
      }
    ]
  },
  {
    "slug": "son-serrure",
    "displayName": "Serrure",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "logement",
      "serrure",
      "ouvrir",
      "fermé à clé"
    ],
    "description": "Bruitage : clé qui tourne dans une serrure, deux tours (clacs à 0,7 s et 2,1 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 81,
    "posterFrame": 0,
    "previewBackground": "#d6e4c8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-serrure/serrure.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/serrure.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-serrure/serrure.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/serrure.mp3"
      }
    ]
  },
  {
    "slug": "son-signature",
    "displayName": "Signature",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "signer",
      "signature"
    ],
    "description": "Bruitage : stylo qui signe, petits traits rapprochés, paraphe final à 0,75 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 28,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-signature/signature.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/signature.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-signature/signature.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/signature.mp3"
      }
    ]
  },
  {
    "slug": "son-soft",
    "displayName": "Choc doux",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "négatif",
      "choc",
      "doux"
    ],
    "description": "Bruitage : petit choc doux.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 6,
    "posterFrame": 0,
    "previewBackground": "#f0c4c0",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-soft/soft.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/soft.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-soft/soft.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/soft.mp3"
      }
    ]
  },
  {
    "slug": "son-sonnette",
    "displayName": "Sonnette",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "logement",
      "visite",
      "visiteur",
      "candidat",
      "sonne",
      "sonnette"
    ],
    "description": "Bruitage : sonnette joyeuse à deux notes, « ding » puis « dong » à 0,2 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 39,
    "posterFrame": 0,
    "previewBackground": "#d6e4c8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-sonnette/sonnette.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/sonnette.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-sonnette/sonnette.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/sonnette.mp3"
      }
    ]
  },
  {
    "slug": "son-succes",
    "displayName": "Succès",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "positif",
      "validé",
      "réglé",
      "accepté",
      "réussi",
      "solution",
      "bonne nouvelle",
      "succès"
    ],
    "description": "Bruitage : arpège doux et rêveur qui monte (5 notes en 0,6 s) puis résonne.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 72,
    "posterFrame": 0,
    "previewBackground": "#c8e8d4",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-succes/succes.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/succes.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-succes/succes.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/succes.mp3"
      }
    ]
  },
  {
    "slug": "son-swell",
    "displayName": "Nappe douce",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "positif",
      "nappe",
      "douce"
    ],
    "description": "Bruitage : nappe chaude qui gonfle puis retombe.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 49,
    "posterFrame": 0,
    "previewBackground": "#c8e8d4",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-swell/swell.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/swell.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-swell/swell.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/swell.mp3"
      }
    ]
  },
  {
    "slug": "son-swing",
    "displayName": "Pancarte qui grince",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "logement",
      "pancarte",
      "grince"
    ],
    "description": "Bruitage : grincement d'une pancarte qui se balance.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 19,
    "posterFrame": 0,
    "previewBackground": "#d6e4c8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-swing/swing.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/swing.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-swing/swing.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/swing.mp3"
      }
    ]
  },
  {
    "slug": "son-swipe-papier",
    "displayName": "Papier qui balaie",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "transition",
      "papier",
      "balaie"
    ],
    "description": "Bruitage : glissement de papier qui monte puis retombe, pic à 0,42 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 23,
    "posterFrame": 0,
    "previewBackground": "#bfe3ea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-swipe-papier/swipe-papier.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/swipe-papier.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-swipe-papier/swipe-papier.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/swipe-papier.mp3"
      }
    ]
  },
  {
    "slug": "son-tampon",
    "displayName": "Tampon encreur",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "documents",
      "tampon",
      "validé",
      "approuvé",
      "payé",
      "envoyé",
      "certifié",
      "encreur"
    ],
    "description": "Bruitage : tampon encreur qui frappe le papier, puis un second contact léger à 0,36 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 17,
    "posterFrame": 0,
    "previewBackground": "#e7dcc8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-tampon/tampon.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/tampon.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-tampon/tampon.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/tampon.mp3"
      }
    ]
  },
  {
    "slug": "son-tick",
    "displayName": "Tic",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "temps"
    ],
    "description": "Bruitage : tic très court.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 2,
    "posterFrame": 0,
    "previewBackground": "#dfe3e8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-tick/tick.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/tick.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-tick/tick.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/tick.mp3"
      }
    ]
  },
  {
    "slug": "son-verrou",
    "displayName": "Verrou",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "logement",
      "verrou",
      "sécuriser",
      "bloqué",
      "protégé",
      "cadenas"
    ],
    "description": "Bruitage : verrou mécanique lourd : approche discrète puis un seul « clac » à 0,6 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 34,
    "posterFrame": 0,
    "previewBackground": "#d6e4c8",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-verrou/verrou.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/verrou.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-verrou/verrou.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/verrou.mp3"
      }
    ]
  },
  {
    "slug": "son-vibreur",
    "displayName": "Vibreur",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "téléphone",
      "message",
      "vibreur"
    ],
    "description": "Bruitage : téléphone qui vibre, deux vibrations (0–0,5 s puis 1,0–1,5 s).",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 46,
    "posterFrame": 0,
    "previewBackground": "#d8cdea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-vibreur/vibreur.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/vibreur.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-vibreur/vibreur.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/vibreur.mp3"
      }
    ]
  },
  {
    "slug": "son-whoosh",
    "displayName": "Whoosh sec",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "transition",
      "whoosh"
    ],
    "description": "Bruitage : souffle aigu et sec qui balaie de gauche à droite.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 10,
    "posterFrame": 0,
    "previewBackground": "#bfe3ea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-whoosh/whoosh.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/whoosh.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-whoosh/whoosh.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/whoosh.mp3"
      }
    ]
  },
  {
    "slug": "son-whoosh-doux",
    "displayName": "Whoosh doux",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "transition",
      "whoosh",
      "doux"
    ],
    "description": "Bruitage : souffle de transition doux et aérien, pic à 0,26 s.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 26,
    "posterFrame": 0,
    "previewBackground": "#bfe3ea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-whoosh-doux/whoosh-doux.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/whoosh-doux.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-whoosh-doux/whoosh-doux.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/whoosh-doux.mp3"
      }
    ]
  },
  {
    "slug": "son-zhhh",
    "displayName": "Souffle zhhh",
    "category": "Sons",
    "tags": [
      "son",
      "bruitage",
      "sfx",
      "transition",
      "souffle",
      "zhhh"
    ],
    "description": "Bruitage : souffle de transition « zhhh ».",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 35,
    "posterFrame": 0,
    "previewBackground": "#bfe3ea",
    "dimensions": null,
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": {
      "sonUrl": {
        "__remotion_element_asset": "son-zhhh/zhhh.mp3"
      }
    },
    "dependencies": [
      {
        "name": "@remotion/media",
        "version": null
      }
    ],
    "medias": {
      "sonUrl": "sons/zhhh.mp3"
    },
    "sons": [],
    "assets": [
      {
        "path": "son-zhhh/zhhh.mp3",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/sons/zhhh.mp3"
      }
    ]
  },
  {
    "slug": "sous-titres-mot-surligne",
    "displayName": "Sous-titres sobres, mot prononcé surligné",
    "category": "Sous-titres",
    "tags": [
      "sous-titres",
      "transcription",
      "captions",
      "karaoké",
      "mot à mot",
      "sobre",
      "classique",
      "capitales",
      "contour",
      "reel",
      "tiktok",
      "face caméra"
    ],
    "description": "Style de sous-titres calé sur la transcription de la voix : deux à quatre mots en capitales blanches cernées de noir, le mot prononcé en couleur.",
    "loopable": false,
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "durationInFrames": 90,
    "posterFrame": 40,
    "previewBackground": "#4a5a6a",
    "dimensions": {
      "width": 1000,
      "height": 320
    },
    "installationMode": "component-owned-sequence",
    "initialProps": null,
    "installationProps": null,
    "dependencies": [
      {
        "name": "@remotion/google-fonts",
        "version": null
      },
      {
        "name": "@remotion/captions",
        "version": null
      }
    ],
    "medias": {},
    "sons": [],
    "assets": []
  },
  {
    "slug": "sous-titres-multicolores",
    "displayName": "Sous-titres mot à mot multicolores",
    "category": "Sous-titres",
    "tags": [
      "sous-titres",
      "transcription",
      "captions",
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
    "description": "Style de sous-titres calé sur la transcription de la voix : un mot à la fois au centre, en grosses lettres larges, avec des mots en couleur et des mots manuscrits pour le rythme.",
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
      },
      {
        "name": "@remotion/captions",
        "version": null
      }
    ],
    "medias": {},
    "sons": [],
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
    "sons": [
      "son-feutre"
    ],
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
    "sons": [
      "son-clic-doux"
    ],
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
    "sons": [
      "son-pop"
    ],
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
    "sons": [
      "son-whoosh-doux"
    ],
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
    "sons": [
      "son-impact",
      "son-boom"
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
    "medias": {},
    "sons": [
      "son-key",
      "son-clavier"
    ],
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
    "sons": [
      "son-pop"
    ],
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
    "sons": [
      "son-enveloppe",
      "son-whoosh-doux"
    ],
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
    "sons": [
      "son-whoosh-doux"
    ],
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
    "sons": [
      "son-whoosh-doux"
    ],
    "assets": [
      {
        "path": "video-carte-arrondie/exemple-video-1.mp4",
        "type": "url",
        "url": "https://bappy-max.github.io/video-effects/medias/exemple-video-1.mp4"
      }
    ]
  }
];
