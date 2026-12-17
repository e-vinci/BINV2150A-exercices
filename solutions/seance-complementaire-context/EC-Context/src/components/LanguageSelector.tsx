// SOLUTION EC-Context - étape 3 : fichier ajouté (sélecteur de langue placé dans l'AppBar)
import { MenuItem, TextField } from "@mui/material";
import { useLanguageContext } from "../hooks/useLanguageContext";
import type { Language } from "../translations";

const LanguageSelector = () => {
  // SOLUTION EC-Context - étape 3 : texte traduit (composant 2/4)
  const { language, setLanguage, t } = useLanguageContext();

  // TextField donne une string : les seules valeurs possibles sont celles des MenuItem, d'où le "as Language"
  return (
    <TextField
      select
      size="small"
      label={t("language")}
      value={language}
      onChange={(event) => setLanguage(event.target.value as Language)}
      sx={{ minWidth: 140 }}
    >
      <MenuItem value="fr">Français</MenuItem>
      <MenuItem value="en">English</MenuItem>
    </TextField>
  );
};

export default LanguageSelector;
