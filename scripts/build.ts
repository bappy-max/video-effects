// Build complet : fiches → registre, index.md, llms.txt, aperçus → site statique.
// Usage : npm run build   (le site est écrit dans build/client)
// Pour un site dans un sous-dossier (GitHub Pages) :
//   BASE_PATH=/video-effects/ SITE_URL=https://moi.github.io/video-effects npm run build
import { execSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  readdirSync,
  renameSync,
  rmSync,
} from "node:fs";
import path from "node:path";
import { synchroniser } from "./sync-registry.ts";

synchroniser();
execSync("npx react-router build", { stdio: "inherit" });

const client = "build/client";
const sousDossier = (process.env.BASE_PATH ?? "/").replace(/^\/|\/$/g, "");

if (sousDossier === "") {
  // Page de repli pour les adresses inconnues (GitHub Pages lit 404.html).
  copyFileSync(
    path.join(client, "__spa-fallback.html"),
    path.join(client, "404.html"),
  );
} else {
  // React Router range les pages dans build/client/<sous-dossier>/ et la page
  // de repli dans build/client/index.html. L'hébergeur sert déjà build/client
  // sous /<sous-dossier>/ : on remonte les pages d'un niveau.
  renameSync(path.join(client, "index.html"), path.join(client, "404.html"));
  const pages = path.join(client, sousDossier);
  for (const nom of readdirSync(pages)) {
    const cible = path.join(client, nom);
    if (existsSync(cible)) rmSync(cible, { recursive: true });
    renameSync(path.join(pages, nom), cible);
  }
  rmSync(pages, { recursive: true });
}

console.log("Site prêt dans build/client (npm run preview pour le voir).");
