// SOLUTION EC18 - étape 6 : fichier ajouté (GET /users/me/loans : les livres empruntés par l'utilisateur connecté)
import type { Book } from "../models/book";

const API_URL = "/api";

export const getLoans = async (token: string): Promise<Book[]> => {
  const response = await fetch(`${API_URL}/users/me/loans`, {
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Vous devez être connecté");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book[];
};
