// SOLUTION EC16 - étape 2 : fichier ajouté (modèles de la ressource books : métier, DBO, DTO)
// SOLUTION EC18 - étape 2 : le champ available est remplacé par l'id de l'emprunteur (null : livre disponible)

/** Livre dans le code métier */
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  borrowerId: number | null; // SOLUTION EC18 - étape 2
}

/** Forme stockée dans data/books.json */
export interface BookDBO {
  id: number;
  title: string;
  author: string;
  year: number;
  borrower_id: number | null; // SOLUTION EC18 - étape 2 : snake_case dans le fichier, comme first_name dans users.json
}

/** Livre renvoyé par l'API */
export interface BookDTO {
  id: number;
  title: string;
  author: string;
  year: number;
  borrowerId: number | null; // SOLUTION EC18 - étape 2 : le frontend compare cet id à celui de l'utilisateur connecté
}

/** Données nécessaires à la création d'un livre (l'id et l'emprunteur sont décidés par le service) */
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
