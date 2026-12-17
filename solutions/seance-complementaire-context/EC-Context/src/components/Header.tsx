// SOLUTION EC-Context - étape 2 : fichier ajouté (AppBar qui contient le bouton du thème)
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLanguageContext } from "../hooks/useLanguageContext";
import ColorModeToggle from "./ColorModeToggle";
import LanguageSelector from "./LanguageSelector";

const Header = () => {
  // SOLUTION EC-Context - étape 3 : texte traduit (composant 3/4)
  const { t } = useLanguageContext();

  // color="default" : fond gris clair ou gris foncé selon le mode, lisible pour le TextField du sélecteur
  return (
    <AppBar position="static" color="default">
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
          {t("appTitle")}
        </Typography>
        {/* SOLUTION EC-Context - étape 3 : sélecteur de langue dans l'AppBar */}
        <LanguageSelector />
        <ColorModeToggle />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
