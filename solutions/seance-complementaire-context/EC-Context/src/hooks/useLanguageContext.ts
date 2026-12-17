// SOLUTION EC-Context - étape 3 : fichier ajouté (lecture du contexte de la langue)
// SOLUTION EC-Context - étape 4 : fichier 3/3 de la langue, le hook qui vérifie la présence du fournisseur
import { useContext } from "react";
import { LanguageContext } from "../contexts/LanguageContext";

export const useLanguageContext = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguageContext doit être utilisé dans un LanguageProvider");
  }
  return context; // LanguageContextType : plus de undefined
};
