// SOLUTION EC15 - étape 3 : fichier ajouté (forme des livres échangés avec l'API)

/** Livre renvoyé par l'API */
// SOLUTION EC16 - étape 6 : même forme que le BookDTO du backend, le frontend ne change pas
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  borrowerId: number | null; // SOLUTION EC18 - étape 4 : remplace available, comme dans le backend (null : livre disponible)
}

/** Livre saisi dans le formulaire d'ajout : l'id est attribué par l'API et un nouveau livre est disponible */
export type NewBook = Omit<Book, "id" | "borrowerId">; // SOLUTION EC18 - étape 4
