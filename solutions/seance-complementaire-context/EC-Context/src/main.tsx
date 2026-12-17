// SOLUTION EC-Context - étape 1 : fichier ajouté (point d'entrée du frontend-boilerplate, sans index.css : CssBaseline le remplace)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import ColorModeProvider from "./contexts/ColorModeProvider";
import LanguageProvider from "./contexts/LanguageProvider";

// SOLUTION EC-Context - étape 2 : ColorModeProvider au-dessus de tous les composants qui lisent le thème
// SOLUTION EC-Context - étape 3 : LanguageProvider au-dessus de tous les composants qui lisent la langue
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColorModeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ColorModeProvider>
  </StrictMode>,
);
