// SOLUTION Context - étape 1 : fichier ajouté (lecture du contexte de la session)
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

// Valeur du AuthProvider le plus proche ; sans fournisseur au-dessus, l'erreur le signale une fois pour toutes
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext doit être utilisé dans un AuthProvider");
  }
  return context; // AuthContextType : plus de undefined
};
