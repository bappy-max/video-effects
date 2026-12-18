# Video Effects

Ma bibliothèque d'effets vidéo pour [Remotion](https://www.remotion.dev) : des composants prêts à copier
dans un projet vidéo, avec un aperçu, une fiche en français et un site de recherche par nom et par tags.

Construite à partir du [template officiel Element Library](https://github.com/remotion-dev/template-element-library).

Site : **https://bappy-max.github.io/video-effects/**

## Ajouter un effet

Demander à l'IA (Claude Code ou Codex) : « Ajoute un effet … ». Elle suit la recette de `CLAUDE.md`
(identique à `AGENTS.md`) : dossier, composant, aperçu, fiche, build, puis elle montre le résultat.

On peut aussi lui envoyer une vidéo contenant un effet qu'on aime : elle le reconstruit (partie 3 de
`CLAUDE.md`). Il faut alors `ffmpeg` sur la machine (`brew install ffmpeg`).

## Utiliser un effet dans un autre projet

Voir la partie 2 de `CLAUDE.md` : lire `index.md` (ou `llms.txt` sur le site), choisir l'effet, puis
l'installer avec `npx remotion elements use <page-de-l-effet> --composition <id> --yes` ou copier son code.

## Monter une vidéo avec la bibliothèque

Le dossier `kit-montage/` est un kit à installer dans l'app Codex (ou Claude Code) : on y envoie une
vidéo face caméra et l'IA la monte (coupes, sous-titres, effets, bruitages). Mode d'emploi :
[`kit-montage/README.md`](kit-montage/README.md).

## Commandes

```sh
npm install
npm run remotion:studio   # Studio, un aperçu par effet
npm run sync              # régénère index.md, llms.txt et les aperçus du Studio
npm run render-previews   # rend les preview.mp4 (-- --element=<slug> pour un seul)
npm run lint              # vérifications
npm run build             # site statique dans build/client
npm run preview           # sert le site construit en local
```

## Déploiement

Le site est publié sur GitHub Pages par `.github/workflows/deploy.yml` à chaque push sur `main`
(réglage unique : Settings → Pages → Source : « GitHub Actions »). Pour tester en local le site tel
qu'il sera servi dans le sous-dossier `/video-effects/` :

```sh
BASE_PATH=/video-effects/ SITE_URL=http://localhost:3000/video-effects npm run build
```

Pour voir la bibliothèque dans le Studio d'un projet vidéo :
`npx remotion elements add-library https://bappy-max.github.io/video-effects/`.

## Licence

Les [conditions de licence de Remotion](https://www.remotion.dev/license) s'appliquent à l'usage de
Remotion. La licence des effets de cette bibliothèque est à choisir.
