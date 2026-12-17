// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)

// URL relative : même origine que la page, le proxy de Vite transmet /api au backend (séance 22)
export const API_URL = "/api";

/** Message compréhensible pour chaque statut d'erreur attendu */
export type ErrorMessages = Partial<Record<number, string>>;

/**
 * fetch ne rejette pas la Promise pour un statut d'erreur HTTP : on vérifie toujours response.ok (séance 21).
 * Le message prévu pour le statut est affiché tel quel par les pages, sinon un message générique.
 */
export const checkResponse = (response: Response, messages: ErrorMessages = {}) => {
  if (!response.ok) throw new Error(messages[response.status] ?? `Erreur HTTP ${response.status}`);
};
