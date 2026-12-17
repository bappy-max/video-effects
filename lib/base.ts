// Le site peut être servi dans un sous-dossier (GitHub Pages : /video-effects/).
// BASE_PATH est lu au build (vite.config.ts) ; BASE_URL finit toujours par « / ».
export const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

// Adresse complète d'une page du site, dans le navigateur.
export const absoluteUrl = (path: string) =>
  new URL(withBase(path), window.location.origin).href;
