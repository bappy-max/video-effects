# Kit de montage — instructions pour les IA

Ce dossier sert à monter des vidéos verticales (Reels, TikTok, Shorts) à partir des vidéos que
Baptiste envoie dans la conversation. Le montage se fait avec [Remotion](https://www.remotion.dev)
et les effets de la bibliothèque Video Effects :

- liste des effets et des sons : https://bappy-max.github.io/video-effects/llms.txt
- fiche d'un effet : https://bappy-max.github.io/video-effects/elements/<slug>.md

`AGENTS.md` (Codex) et `CLAUDE.md` (Claude Code) ont exactement le même contenu.

Baptiste ne tape aucune commande : c'est toi qui lances tout. Il voit seulement la conversation et
la vidéo finie. Écris-lui en français, simplement, sans jargon technique.

## Organisation

```
AGENTS.md, CLAUDE.md   cette recette
README.md              le mode d'emploi pour Baptiste
modele/                le projet Remotion vide, copié pour chaque nouvelle vidéo (ne pas le modifier)
montages/<nom>/        un montage = un dossier, copie de modele/
  rushes/              les vidéos reçues, telles quelles
  public/rushes/       les mêmes, converties pour Remotion
  travail/             sons 16 kHz, transcriptions, repères
  src/plan.json        le plan de coupe : les morceaux gardés, dans l'ordre
  src/sous-titres.json les mots dits, calés sur le temps du montage (généré)
  src/Montage.tsx      la composition : les plans, puis sous-titres, effets et bruitages
  outputs/             la vidéo finie et les images de vérification
```

Commandes, à lancer dans `montages/<nom>/` :

| Commande | Rôle |
|---|---|
| `npm run preparer` | convertit les vidéos de `rushes/` (H.264, 1080×1920, 30 i/s, couleurs SDR, voix normalisée) |
| `npm run transcrire` | transcrit la voix mot par mot, en local (Whisper) |
| `npm run decouper` | propose un plan de coupe sans les silences |
| `npm run sous-titres` | recale les mots sur le montage ; écrit `travail/mots-montage.txt` |
| `npm run verifier` | rend des images fixes dans `outputs/verif/` |
| `npm run rendu -- <nom>` | rend `outputs/<nom>.mp4`, son normalisé |
| `npm run lint` | vérifie les types |

ffmpeg n'est pas nécessaire : les scripts utilisent celui de Remotion (`npx remotion ffmpeg`).

## Recette : monter une vidéo

Suivre les étapes dans l'ordre. Ne demander à Baptiste que ce qui manque vraiment ; sinon, prendre
les choix par défaut et les lui dire à la fin.

### Étape 1 — Comprendre la demande

Relever dans son message : le sujet, la durée visée, le style de sous-titres, les effets ou moments
qu'il veut voir, ce qu'il faut couper. Par défaut : rythme serré (silences coupés), sous-titres
`sous-titres-mot-surligne`, deux à cinq effets sur les moments forts, bruitages discrets, pas de
musique.

### Étape 2 — Créer le dossier du montage

Nom court, en minuscules, sans accents : la date puis le sujet (`2026-12-18-depot-garantie`).

```sh
mkdir -p montages
cp -R modele montages/<nom>
cd montages/<nom>
npm install
mkdir -p rushes
```

Copier dans `montages/<nom>/rushes/` chaque vidéo reçue dans la conversation, sans la renommer.
S'il y en a plusieurs, l'ordre alphabétique des noms est l'ordre du montage par défaut.

### Étape 3 — Préparer et transcrire

```sh
npm run preparer
npm run transcrire
```

La première transcription installe Whisper et son modèle dans `~/.kit-montage/` (une compilation
d'une minute environ, puis 1,5 Go à télécharger) : prévenir Baptiste que la première fois est longue.
Ensuite c'est réutilisé par tous les montages. `--modele=small` va plus vite, mais se trompe plus.

Lire `travail/<rush>.texte.txt` (le texte en phrases, avec les temps). Si un mot est mal compris
(nom propre, chiffre, terme technique), corriger son `text` dans `travail/<rush>.mots.json`, sans
toucher aux temps. Supprimer les lignes inventées par Whisper sur un silence, typiquement
« Sous-titres réalisés par… » ou « Merci d'avoir regardé ».

`preparer` signale une vidéo horizontale (recadrée au centre) ou sans son (pas de transcription) :
le dire à Baptiste.

### Étape 4 — Le plan de coupe

```sh
npm run decouper
```

Il écrit `src/plan.json` : un plan par phrase, silences enlevés. Chaque plan a `rush`, `debut` et
`fin` (secondes dans le rush), `texte` (ce qui est dit, pour relire) et un `zoom` facultatif.

Le relire comme un monteur, et le corriger à la main :

- **Prises ratées** : une phrase dite deux fois → garder la dernière prise, supprimer l'autre plan.
  Une phrase abandonnée ou un « euh » seul dans un plan → supprimer le plan.
- **Couper dans un plan** : prendre les temps des mots dans `travail/<rush>.mots.json`, couper
  0,1 s avant le premier mot gardé et 0,15 s après le dernier (en secondes = ms ÷ 1000).
- **Varier le cadre** : quand deux plans du même rush se suivent, la coupe se voit ; donner
  `"zoom": 1.15` à un plan sur deux (ou 1.1 à 1.2) pour en faire un changement de plan.
- Ne pas changer l'ordre des phrases sauf si Baptiste le demande.
- Pour régler la pause gardée : `npm run decouper -- --pause=0.6 --remplacer` (0,45 s par défaut).

Puis :

```sh
npm run sous-titres
```

`travail/mots-montage.txt` donne, pour chaque mot gardé, son **image dans le montage** : c'est là
qu'on lit où placer un effet. À relancer après chaque changement du plan ou de `mots.json`.

### Étape 5 — Les sous-titres

Choisir un style dans la catégorie « Sous-titres » de llms.txt (par défaut `sous-titres-mot-surligne`)
et l'installer :

```sh
npx remotion elements use https://bappy-max.github.io/video-effects/elements/<style> --composition Montage --yes
```

La commande copie le composant dans `src/` et l'ajoute à la fin de `src/Montage.tsx`, au début de la
vidéo, centré. Le régler ainsi :

```tsx
<SousTitresMotSurligne
  captions={sousTitres}
  from={0}
  durationInFrames={dureeMontage}
  name="Sous-titres"
  style={{ width: 1000, height: 320, position: "absolute", translate: "40px 1250px" }}
/>
```

`sousTitres` est exporté par `src/Montage.tsx` ; `dureeMontage` vient de `./plan` (l'ajouter à l'import).
Garder les sous-titres hors des 300 px du haut et des 400 px du bas (boutons des réseaux) et sous le
menton : vérifier à l'étape 8.

Style `sous-titres-multicolores` : on peut colorer un mot en l'écrivant `*mot*` (2e couleur), `#mot#`
(3e couleur) ou `_mot_` (manuscrit). Écrire ces marques dans `travail/<rush>.mots.json` (pas dans
`src/sous-titres.json`, qui est régénéré), puis relancer `npm run sous-titres`. Un mot fort par
phrase au plus.

### Étape 6 — Les effets

Lire llms.txt et la fiche de chaque effet envisagé (« Quand l'utiliser », « À éviter »). Choisir
deux à cinq effets qui servent ce qui est dit : un chiffre → compteur, une liste → liste cochée, un
statut (payé, refusé) → étiquette, un mot fort → annotation, un changement de sujet → transition.
Pas d'effet à chaque phrase, et jamais deux effets au même endroit en même temps.

Pour chacun :

1. L'installer avec la même commande que les sous-titres (`.../elements/<slug>`).
2. Régler `from` sur l'image du mot dans `travail/mots-montage.txt` (2 à 4 images avant, pour que
   l'effet soit là quand le mot est dit), `durationInFrames` selon la fiche, et les réglages de la
   fiche (texte, couleurs, valeurs).
3. Le placer avec `translate: "<x>px <y>px"` (coin haut gauche de sa boîte, dans un cadre de
   1080×1920) dans une zone libre : ne pas cacher le visage ni les sous-titres.
4. **Médias** : si l'effet affiche une vidéo ou une photo (`videoUrl`, `photoUrl`…), l'installation a
   mis un fichier d'exemple dans `public/<slug>/`. Le remplacer par le média de Baptiste
   (`staticFile("rushes/<nom>.mp4")` pour un de ses rushes). Ne jamais livrer un montage qui montre
   « VOTRE VIDÉO » ou un exemple dessiné ; s'il manque un média, le demander.

Pour réutiliser un effet déjà installé, ne pas le réinstaller : recopier son élément JSX dans
`Montage.tsx` et changer `from` et les réglages. Le code copié appartient au montage : on peut
l'adapter.

### Étape 7 — Les bruitages

Pour chaque effet posé, regarder ses « Sons conseillés » (fiche et llms.txt). Installer le son
comme un effet ; son fichier, mis dans `public/<slug>/`, est à garder. Le démarrer à l'image de
l'action, moins le décalage donné par la ligne « Placement » de sa fiche (`from={action - 8}`).

- La voix passe d'abord : régler `volume` des bruitages à 0,6 fois la valeur par défaut de la fiche.
- Un whoosh sur quelques coupes importantes seulement, pas sur chaque coupe.
- Deux sons au plus au même moment, et pas un son à chaque phrase.

### Étape 8 — Vérifier

```sh
npm run lint
npm run verifier                  # 12 images réparties sur le montage
npm run verifier -- 45 120 300    # ou des images précises (les moments des effets)
```

Regarder les images de `outputs/verif/` : sous-titres lisibles et pas coupés, effets visibles et
bien placés, visage dégagé, pas d'image noire entre deux plans, pas d'exemple « VOTRE VIDÉO ».
Corriger et revérifier.

### Étape 9 — Rendre et livrer

```sh
npm run rendu -- <nom>
```

La vidéo finie est `outputs/<nom>.mp4` (son à −14 LUFS, comme le demandent les réseaux). La donner
à Baptiste avec un résumé court : durée avant et après, ce qui a été coupé, les effets et sons
posés avec leur moment, les choix faits par défaut. Lui demander s'il veut des retouches ; pour une
retouche, modifier le plan ou `Montage.tsx`, revérifier les images touchées et refaire le rendu.

## Règles

- Les vidéos de Baptiste restent sur la machine : rien n'est envoyé en ligne (la transcription est
  locale). Ne jamais les committer ni les publier.
- Ne pas modifier `modele/` pour un montage : on modifie la copie dans `montages/<nom>/`.
- N'utiliser que les effets et sons de la bibliothèque, ou des formes dessinées par code. Pas de
  logo, de marque, d'image trouvée sur Internet ni de vraie personne autre que Baptiste.
- Si un effet manque dans la bibliothèque, le dire à Baptiste plutôt que d'en bricoler un : il
  pourra l'ajouter à la bibliothèque.
- Images et temps : le montage est à 30 images par seconde ; image = secondes × 30.

## Mettre le kit à jour

Depuis ce dossier (les montages ne sont pas touchés) :

```sh
curl -L https://codeload.github.com/bappy-max/video-effects/tar.gz/main | tar -xz --strip-components=2 video-effects-main/kit-montage
```
