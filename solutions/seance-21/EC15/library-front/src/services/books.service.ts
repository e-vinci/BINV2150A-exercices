// SOLUTION EC15 - étape 3 : fichier ajouté (appels HTTP vers l'API des livres, partie Model de MVVM)
import type { Book, NewBook } from "../models/book";

const API_URL = "http://localhost:3001";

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
    body: JSON.stringify({ ...book, available: true }), // JSON Server enregistre le corps tel quel : un nouveau livre est disponible
  });
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book; // le livre créé, avec l'id attribué par l'API
};

export const deleteBook = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}`, { method: "DELETE" });
  if (response.status === 404) throw new Error("Livre introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};
