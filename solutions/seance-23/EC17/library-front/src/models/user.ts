// SOLUTION EC17 - étape 2 : fichier ajouté (types de l'authentification, repris du boilerplate frontend de l'examen)

/** Utilisateur renvoyé par GET /auth/me (le UserDTO du backend, jamais le mot de passe) */
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: "user" | "admin";
}

/** Corps de POST /auth/register */
export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}
