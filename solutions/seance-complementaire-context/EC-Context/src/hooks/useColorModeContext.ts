// SOLUTION EC-Context - étape 2 : fichier ajouté (lecture du contexte du thème)
// SOLUTION EC-Context - étape 4 : fichier 3/3 du thème, le hook qui vérifie la présence du fournisseur
import { useContext } from "react";
import { ColorModeContext } from "../contexts/ColorModeContext";

export const useColorModeContext = () => {
  const context = useContext(ColorModeContext);
  if (!context) {
    throw new Error("useColorModeContext doit être utilisé dans un ColorModeProvider");
  }
  return context; // ColorModeContextType : plus de undefined
};
