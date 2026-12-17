// SOLUTION EC-Context - étape 2 : fichier ajouté (fournisseur du thème)
// SOLUTION EC-Context - étape 4 : fichier 2/3 du thème, le composant fournisseur (uniquement un composant)
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useState, type ReactNode } from "react";
import { ColorModeContext, type ColorMode } from "./ColorModeContext";

const ColorModeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ColorMode>("light");

  const toggleColorMode = () => setMode((prev) => (prev === "light" ? "dark" : "light"));

  // Le fournisseur n'est réaffiché que quand mode change : le thème est recréé seulement à ce moment
  const theme = createTheme({ palette: { mode } });

  // ThemeProvider donne le thème aux composants MUI, CssBaseline applique aussi le fond sombre à la page
  return (
    <ColorModeContext value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext>
  );
};

export default ColorModeProvider;
