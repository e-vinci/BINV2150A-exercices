// SOLUTION EC15 - étape 4 : fichier ajouté (message affichable pour une erreur attrapée par catch)

/** catch reçoit une valeur de type unknown : n'importe quoi peut être lancé avec throw */
export const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : "Erreur inconnue");
