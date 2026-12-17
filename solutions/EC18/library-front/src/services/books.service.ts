import type { Book, NewBook } from "../models/book";

const API_URL = "/api";

export const getBooks = async (): Promise<Book[]> => {
  const response = await fetch(`${API_URL}/books`);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book[];
};

export const getBook = async (id: number): Promise<Book> => {
  const response = await fetch(`${API_URL}/books/${id}`);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book;
};

export const createBook = async (book: NewBook, token: string): Promise<Book> => {
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(book),
  });
  if (response.status === 400) throw new Error("Le livre est invalide");
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book;
};

export const deleteBook = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 403) throw new Error("Seul un administrateur peut supprimer un livre");
  if (response.status === 404) throw new Error("Livre introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  // 204 : pas de corps
};

export const borrowBook = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}/borrow`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 404) throw new Error("Livre introuvable");
  if (response.status === 409) throw new Error("Ce livre est déjà emprunté");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

export const returnBook = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/books/${id}/return`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 403) throw new Error("Vous n'avez pas emprunté ce livre");
  if (response.status === 404) throw new Error("Livre introuvable");
  if (response.status === 409) throw new Error("Ce livre n'est pas emprunté");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

export const getMyLoans = async (token: string): Promise<Book[]> => {
  const response = await fetch(`${API_URL}/users/me/loans`, {
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Book[];
};