# Kit de montage

Tu envoies une vidéo face caméra dans la conversation Codex (ou Claude Code), tu dis ce que tu veux,
et l'IA fait le montage : coupe des silences et des ratés, sous-titres mot à mot, effets et
bruitages de la bibliothèque [Video Effects](https://bappy-max.github.io/video-effects/), puis te
rend une vidéo verticale prête à publier. Tu n'as aucune commande à taper.

## Installer (une seule fois)

Dans l'app Codex, ouvre le dossier de projet où tu veux faire tes montages, et envoie :

> Installe le kit de montage dans ce dossier : lance
> `curl -L https://codeload.github.com/bappy-max/video-effects/tar.gz/main | tar -xz --strip-components=2 video-effects-main/kit-montage`
> puis lis AGENTS.md.

Codex peut te demander d'autoriser l'accès au réseau : accepte (il télécharge le kit, puis les
outils de montage).

## Monter une vidéo

Joins ta ou tes vidéos au message et écris par exemple :

> Monte cette vidéo. Sujet : le dépôt de garantie. Vise 45 secondes, coupe les hésitations.
> Mets un compteur quand je dis « deux mois de loyer » et une étiquette « Refusé » à la fin.

Tu peux préciser, ou laisser l'IA choisir :

- la durée visée et ce qu'il faut couper ;
- le style de sous-titres : sobres (mot prononcé surligné) ou multicolores (un mot à la fois) ;
- les effets voulus et à quel moment (regarde la [bibliothèque](https://bappy-max.github.io/video-effects/)) ;
- les bruitages : discrets par défaut, ou aucun.

La vidéo finie arrive dans `montages/<nom>/outputs/`. Demande les retouches dans la même
conversation (« décale l'étiquette d'une seconde », « enlève le whoosh du début »…).

**La première fois est longue** : l'outil de transcription s'installe sur ton Mac (environ
1,5 Go, une dizaine de minutes). Les fois suivantes, la transcription d'une vidéo prend quelques minutes au
plus.

## Bon à savoir

- Tout reste sur ton Mac : la transcription se fait en local, rien n'est envoyé en ligne.
- Les vidéos iPhone en HDR sont converties automatiquement (sinon les couleurs sortent délavées).
- Filme en vertical : une vidéo horizontale est recadrée au centre.
- Pour mettre le kit à jour, demande : « Mets le kit de montage à jour » (la commande est à la fin
  d'AGENTS.md ; tes montages ne sont pas touchés).
