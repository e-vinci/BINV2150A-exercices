// SOLUTION EC-Context - étape 2 : fichier ajouté (bouton qui bascule le mode, composant séparé placé dans l'AppBar)
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Button } from "@mui/material";
import { useColorModeContext } from "../hooks/useColorModeContext";
import { useLanguageContext } from "../hooks/useLanguageContext";

const ColorModeToggle = () => {
  const { mode, toggleColorMode } = useColorModeContext();
  // SOLUTION EC-Context - étape 3 : texte traduit (composant 1/4)
  const { t } = useLanguageContext();

  // Le bouton annonce le mode vers lequel il bascule
  return (
    <Button
      color="inherit"
      onClick={toggleColorMode}
      startIcon={mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
    >
      {t(mode === "light" ? "darkMode" : "lightMode")}
    </Button>
  );
};

export default ColorModeToggle;
