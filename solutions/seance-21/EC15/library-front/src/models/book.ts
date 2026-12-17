// SOLUTION EC15 - étape 3 : fichier ajouté (forme des livres échangés avec l'API)

/** Livre renvoyé par l'API (même forme que dans db.json) */
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

/** Livre saisi dans le formulaire d'ajout : l'id est attribué par l'API et un nouveau livre est disponible */
export type NewBook = Omit<Book, "id" | "available">;
