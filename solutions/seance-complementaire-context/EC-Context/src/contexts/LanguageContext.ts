// SOLUTION EC-Context - étape 3 : fichier ajouté (contexte de la langue)
// SOLUTION EC-Context - étape 4 : fichier 1/3 de la langue, createContext + type (pas de composant)
import { createContext } from "react";
import type { Language, TranslationKey } from "../translations";

export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string; // seules les clés de TranslationKey sont acceptées
}

// undefined : valeur lue seulement par un composant sans LanguageProvider au-dessus de lui
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
