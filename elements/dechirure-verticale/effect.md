---
slug: dechirure-verticale
nom: Déchirure verticale qui s'ouvre
categorie: Transitions
tags: transition, déchirure, papier déchiré, fente, ouvrir, révéler, collage, deux vidéos, noir et blanc
description: Une fente déchirée s'ouvre au milieu de la vidéo ; ses deux moitiés aux bords de papier blanc s'écartent et révèlent la seconde vidéo.
duree: 45
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 28
dependances: @remotion/media
medias: videoAUrl=exemple-video-3.mp4, videoBUrl=exemple-personne.mp4
sons: son-enveloppe, son-whoosh-doux
---

# Déchirure verticale qui s'ouvre

La vidéo se déchire de haut en bas, au milieu de l'écran : une fente aux bords de papier blanc irréguliers s'ouvre doucement puis de plus en plus vite, les deux moitiés filent vers les bords et révèlent la seconde vidéo, en noir et blanc tant que la fente s'ouvre puis en couleur.

## Quand l'utiliser

- Révéler un nouveau plan avec un effet collage, au moment d'un « un jour… », « et puis… ».
- Après « Papier froissé qui se déplie » : la page blanche se déchire et laisse voir la suite.
- **Médias** : l'installation fournit deux vidéos d'exemple (`public/dechirure-verticale/`) ; les remplacer dans `videoAUrl` (celle qui se déchire) et `videoBUrl` (celle qui apparaît). Pour déchirer une page blanche, mettre une vidéo ou une image blanche en `videoAUrl`.
- À éviter : un sujet important pile au milieu de la première vidéo (la fente le coupe en deux) ; enchaîner deux déchirures.

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoAUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo qui se déchire |
| `videoBUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo révélée, qui démarre au moment de la déchirure |
| `attente` | nombre entier | `20` | Images de la première vidéo avant la déchirure |
| `dureeOuverture` | nombre entier | `12` | Images pour que la fente s'ouvre en grand |
| `couleurBord` | couleur | `"#ffffff"` | Couleur des bords déchirés |
| `noirEtBlancPendant` | oui/non | `true` | Seconde vidéo en noir et blanc tant que la fente s'ouvre |
| `graine` | texte | `"verticale"` | Changer ce mot change la forme de la déchirure |

## Durée

45 images, soit 1,5 s à 30 images par seconde : la première vidéo joue 20 images, la fente s'ouvre en 12 images, puis la seconde vidéo continue en couleur jusqu'à la fin. Si on raccourcit l'effet, l'attente diminue d'abord, puis l'ouverture.

Loopable : non (une seule déchirure).

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { DechirureVerticale } from "./dechirure-verticale.element";

<DechirureVerticale from={0} durationInFrames={45} videoAUrl={staticFile("plan-1.mp4")} videoBUrl={staticFile("plan-2.mp4")} />
```
