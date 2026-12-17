// SOLUTION Context - étape 1 : fichier ajouté (le contexte et son type, aucun composant)
import { createContext } from "react";
import type { useAuth } from "../hooks/useAuth";

// Type de ce que retourne useAuth : token, user, login, register et logout
export type AuthContextType = ReturnType<typeof useAuth>;

// undefined : valeur par défaut, lue seulement par un composant sans AuthProvider au-dessus de lui
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
