// SOLUTION EC-Context - étape 3 : fichier ajouté (contenu de la page, textes traduits)
import { Typography } from "@mui/material";
import { useLanguageContext } from "../hooks/useLanguageContext";

const Welcome = () => {
  // SOLUTION EC-Context - étape 3 : texte traduit (composant 4/4)
  const { t } = useLanguageContext();

  return (
    <>
      <Typography variant="h4" component="h2" gutterBottom>
        {t("welcome")}
      </Typography>
      <Typography>{t("description")}</Typography>
    </>
  );
};

export default Welcome;
