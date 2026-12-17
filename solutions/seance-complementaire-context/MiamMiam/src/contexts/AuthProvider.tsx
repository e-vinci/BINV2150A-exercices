// SOLUTION Context - étape 1 : fichier ajouté (le fournisseur, seul export du fichier pour Fast Refresh)
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { useAuth } from "../hooks/useAuth";

// Le hook partage la logique, le contexte partage l'état : une seule session, lue par tous les descendants
const AuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuth(); // l'unique appel de useAuth de toute l'application

  return <AuthContext value={auth}>{children}</AuthContext>;
};

export default AuthProvider;
