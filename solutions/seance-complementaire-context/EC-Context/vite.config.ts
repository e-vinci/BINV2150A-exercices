// SOLUTION EC-Context - étape 1 : fichier ajouté (vite.config.ts du frontend-boilerplate, sans le proxy : pas de backend ici)
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});
