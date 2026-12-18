---
slug: look-film-ancien
nom: Look film ancien
categorie: Vidéo
tags: vieux film, film ancien, pellicule, rétro, vintage, noir et blanc, sépia, grain, rayures, souvenir, flash-back
description: Donne à une vidéo l'aspect d'une vieille pellicule : noir et blanc ou sépia, grain, rayures, poussières, coins sombres et image qui sautille.
duree: 90
fps: 30
loopable: non
largeur: plein-cadre
hauteur: plein-cadre
mode: component-owned-sequence
image_affiche: 45
dependances: @remotion/media
medias: videoUrl=exemple-personne.mp4
---

# Look film ancien

La vidéo passe en noir et blanc (ou en sépia) ; un grain fin bouge à chaque image, des rayures verticales et des poussières apparaissent et disparaissent au hasard, les coins s'assombrissent, la lumière vacille et l'image sautille légèrement, comme une vieille pellicule projetée.

## Quand l'utiliser

- Un flash-back, un « avant », un souvenir : « il y a dix ans… », « à l'époque… ».
- Donner un ton nostalgique ou décalé à une séquence ordinaire.
- **Sans vidéo** (réglage `videoUrl` vidé) : il ne reste que le grain, les rayures, les poussières et les coins sombres, à poser par-dessus d'autres éléments (texte, photo, autre effet).
- **Médias** : l'installation fournit une vidéo d'exemple (`public/look-film-ancien/exemple-personne.mp4`) ; la remplacer par sa propre vidéo dans le réglage `videoUrl`.
- Pour passer d'une vidéo normale à une vidéo vieillie avec une déchirure, prendre « Déchirure entre deux vidéos ».
- À éviter : toute une vidéo dans ce style, l'œil se fatigue ; du petit texte par-dessus (le grain et les rayures le brouillent).

## Réglages

| Réglage | Type | Défaut | Rôle |
|---|---|---|---|
| `videoUrl` | vidéo | aucun (exemple fourni à l'installation) | La vidéo à vieillir ; vide : seulement le grain, les rayures et les coins |
| `teinte` | `"noir-et-blanc"` / `"sepia"` / `"couleur"` | `"noir-et-blanc"` | Noir et blanc, sépia, ou couleurs passées |
| `grain` | nombre | `0.35` | Force du grain, de 0 (aucun) à 1 |
| `rayures` | nombre entier | `3` | Nombre maximal de rayures verticales par image |
| `poussieres` | nombre entier | `6` | Nombre maximal de poussières par image |
| `coins` | nombre | `0.55` | Assombrissement des coins, de 0 (aucun) à 1 |
| `scintillement` | oui/non | `true` | Faire varier légèrement la lumière à chaque image |
| `tremblement` | oui/non | `true` | Faire sautiller l'image comme une pellicule mal tenue |

## Durée

90 images, soit 3 s à 30 images par seconde, sans entrée ni sortie : l'aspect vieux film est là de la première à la dernière image. On peut raccourcir ou rallonger l'effet librement ; si la vidéo est plus courte que l'effet, elle repart du début.

Loopable : non avec une vidéo (elle repart du début avec une coupure). Sans vidéo, le calque change à chaque image : il peut se répéter sans raccord visible.

## Exemple d'appel

```tsx
import { staticFile } from "remotion";
import { LookFilmAncien } from "./look-film-ancien.element";

<LookFilmAncien from={0} durationInFrames={90} videoUrl={staticFile("souvenir.mp4")} teinte="sepia" />
```
