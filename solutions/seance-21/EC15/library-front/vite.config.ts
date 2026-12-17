// SOLUTION EC15 - étape 1 : fichier ajouté (configuration Vite + React, sans proxy : JSON Server autorise toutes les origines)
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});
