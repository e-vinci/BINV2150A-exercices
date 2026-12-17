// SOLUTION EC-Context - étape 3 : fichier ajouté (langues et traductions)

export type Language = "fr" | "en";

// Union de chaînes littérales : t("welcom") est refusé à la compilation
export type TranslationKey = "appTitle" | "welcome" | "description" | "language" | "darkMode" | "lightMode";

// Record<Language, Record<TranslationKey, string>> : chaque langue doit définir toutes les clés, ni plus ni moins
export const translations: Record<Language, Record<TranslationKey, string>> = {
  fr: {
    appTitle: "Thème et langue",
    welcome: "Bienvenue",
    description: "Le thème et la langue de cette page viennent de deux contextes React.",
    language: "Langue",
    darkMode: "Mode sombre",
    lightMode: "Mode clair",
  },
  en: {
    appTitle: "Theme and language",
    welcome: "Welcome",
    description: "The theme and the language of this page come from two React contexts.",
    language: "Language",
    darkMode: "Dark mode",
    lightMode: "Light mode",
  },
};
