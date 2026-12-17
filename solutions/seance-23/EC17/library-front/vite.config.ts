// SOLUTION EC15 - étape 1 : fichier ajouté (configuration Vite + React)
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // SOLUTION EC16 - étape 6 : proxy de Vite, toute requête /api/... est transmise au backend sans le préfixe /api
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
