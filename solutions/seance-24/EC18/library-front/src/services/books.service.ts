// SOLUTION EC15 - étape 3 : fichier ajouté (appels HTTP vers l'API des livres, partie Model de MVVM)
// SOLUTION EC18 - étapes 4 et 5 : les routes protégées reçoivent le token en paramètre, avec un message par statut d'erreur attendu
import type { Book, NewBook } from "../models/book";

// SOLUTION EC16 - étape 6 : URL relative, même origine que la page ; le proxy de Vite transmet /api au backend.
// (Étape 5 : avec "http://localhost:3000", le navigateur bloque la réponse, faute d'en-tête Access-Control-Allow-Origin.)
const API_URL = "/api";

const NOT_LOGGED_IN = "Vous devez être connecté"; // SOLUTION EC18 - étape 5 : message des 401 (token absent ou expiré)

export const getBooks = async (): Promise<Book[]> => {
  const response = await fetch(`${API_URL}/books`);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book[];
};

export const getBook = async (id: number): Promise<Book> => {
  const response = await fetch(`${API_URL}/books/${id}`);
  if (response.status === 404) throw new Error("Livre introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book;
};

export const createBook = async (book: NewBook, token: string): Promise<Book> => {
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token }, // SOLUTION EC18 - étape 4 : token tel quel
    body: JSON.stringify(book), // SOLUTION EC16 - étape 3 : c'est le backend qui rend un nouveau livre disponible
  });
  if (response.status === 400) throw new Error("Livre invalide : titre, auteur et année (nombre entier) sont obligatoires"); // SOLUTION EC16 - étape 3 : refus du type guard
  if (response.status === 401) throw new Error(NOT_LOGGED_IN); // SOLUTION EC18 - étape 5
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book; // le livre créé, avec l'id attribué par l'API
};

export const deleteBook = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }, // SOLUTION EC18 - étape 4
  });
  // SOLUTION EC18 - étape 5 : 401 et 403 (réservé aux administrateurs)
  if (response.status === 401) throw new Error(NOT_LOGGED_IN);
  if (response.status === 403) throw new Error("Seul un administrateur peut supprimer un livre");
  if (response.status === 404) throw new Error("Livre introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  // 204 : pas de corps, rien à lire (response.json() lèverait une erreur)
};

// SOLUTION EC18 - étapes 4 et 5 : emprunt (204, ou 409 si un autre utilisateur l'a emprunté entre-temps)
export const borrowBook = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}/borrow`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error(NOT_LOGGED_IN);
  if (response.status === 404) throw new Error("Livre introuvable");
  if (response.status === 409) throw new Error("Ce livre est déjà emprunté");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

// SOLUTION EC18 - étapes 4 et 5 : retour (204, 403 si l'utilisateur n'est ni l'emprunteur ni un administrateur)
export const returnBook = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}/return`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error(NOT_LOGGED_IN);
  if (response.status === 403) throw new Error("Vous n'êtes pas l'emprunteur de ce livre");
  if (response.status === 404) throw new Error("Livre introuvable");
  if (response.status === 409) throw new Error("Ce livre n'est pas emprunté");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};
