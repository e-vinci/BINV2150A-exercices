// SOLUTION EC16 - étape 2 : fichier ajouté (modèles de la ressource books : métier, DBO, DTO)

/** Livre dans le code métier */
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

/** Forme stockée dans data/books.json */
export interface BookDBO {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

/** Livre renvoyé par l'API */
export interface BookDTO {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

/** Données nécessaires à la création d'un livre (l'id et la disponibilité sont décidés par le service) */
export interface NewBook {
  title: string;
  author: string;
  year: number;
}

/** Corps de POST /books */
export interface NewBookDTO {
  title: string;
  author: string;
  year: number;
}
