// SOLUTION EC15 - étape 3 : fichier ajouté (appels HTTP vers l'API des livres, partie Model de MVVM)
import type { Book, NewBook } from "../models/book";

// SOLUTION EC16 - étape 6 : URL relative, même origine que la page ; le proxy de Vite transmet /api au backend.
// (Étape 5 : avec "http://localhost:3000", le navigateur bloque la réponse, faute d'en-tête Access-Control-Allow-Origin.)
const API_URL = "/api";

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

export const createBook = async (book: NewBook): Promise<Book> => {
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book), // SOLUTION EC16 - étape 3 : c'est le backend qui rend un nouveau livre disponible
  });
  if (response.status === 400) throw new Error("Livre invalide : titre, auteur et année (nombre entier) sont obligatoires"); // SOLUTION EC16 - étape 3 : refus du type guard
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book; // le livre créé, avec l'id attribué par l'API
};

export const deleteBook = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}`, { method: "DELETE" });
  if (response.status === 404) throw new Error("Livre introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};
