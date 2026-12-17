// SOLUTION EC-Context - étape 2 : fichier ajouté (contexte du thème)
// SOLUTION EC-Context - étape 4 : fichier 1/3 du thème, createContext + type (pas de composant)
import { createContext } from "react";

export type ColorMode = "light" | "dark";

export interface ColorModeContextType {
  mode: ColorMode;
  toggleColorMode: () => void;
}

// undefined : valeur lue seulement par un composant sans ColorModeProvider au-dessus de lui
export const ColorModeContext = createContext<ColorModeContextType | undefined>(undefined);
