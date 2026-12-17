import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Sous-dossier du site, par exemple /video-effects/ sur GitHub Pages.
  base: process.env.BASE_PATH ?? "/",
  plugins: [reactRouter(), tailwindcss()],
});
