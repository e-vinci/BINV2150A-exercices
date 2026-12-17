// SOLUTION EC-Context - étape 3 : fichier ajouté (fournisseur de la langue)
// SOLUTION EC-Context - étape 4 : fichier 2/3 de la langue, le composant fournisseur (uniquement un composant)
import { useState, type ReactNode } from "react";
import { translations, type Language, type TranslationKey } from "../translations";
import { LanguageContext } from "./LanguageContext";

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("fr");

  // Toujours une chaîne : les types garantissent que la clé existe dans chaque langue
  const t = (key: TranslationKey) => translations[language][key];

  return <LanguageContext value={{ language, setLanguage, t }}>{children}</LanguageContext>;
};

export default LanguageProvider;
