// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)

/** Une valeur attrapée par catch est de type unknown : n'importe quoi peut être lancé avec throw (séance 21) */
export const getErrorMessage = (err: unknown): string =>
  err instanceof Error ? err.message : "Erreur inconnue";
