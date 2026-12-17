// Build complet : fiches → registre, index.md, llms.txt, aperçus → site statique.
// Usage : npm run build   (le site est écrit dans build/client)
import { execSync } from "node:child_process";
import { synchroniser } from "./sync-registry.ts";

synchroniser();
execSync("npx react-router build", { stdio: "inherit" });
console.log("Site prêt dans build/client (npm run preview pour le voir).");
