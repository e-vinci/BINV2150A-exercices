// SOLUTION EC15 - étape 1 : fichier ajouté (point d'entrée de Vite, identique au boilerplate frontend)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
