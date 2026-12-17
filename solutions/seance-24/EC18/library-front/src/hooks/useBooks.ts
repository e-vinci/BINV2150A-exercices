// SOLUTION EC15 - étapes 4 et 6 : fichier ajouté (ViewModel de la liste des livres, appelé une seule fois dans App)
import { useEffect, useState } from "react";
import type { Book, NewBook } from "../models/book";
import * as booksService from "../services/books.service";
import { errorMessage } from "../utils/errors";

// SOLUTION EC18 - étape 4 : App transmet le token de useAuth, comme une prop à un composant
export const useBooks = (token: string | null) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // SOLUTION EC15 - étape 4 : chargement de la liste au démarrage, avec ses trois états (chargement, erreur, données)
  useEffect(() => {
    booksService
      .getBooks()
      .then(setBooks)
      .catch((err: unknown) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // SOLUTION EC18 - étape 4 : token des routes protégées (les pages masquent ces actions sans connexion, le hook ne le suppose pas)
  const requireToken = (): string => {
    if (!token) throw new Error("Vous devez être connecté");
    return token;
  };

  // SOLUTION EC15 - étape 6 : POST, puis ajout à la liste du livre renvoyé par l'API (avec son id)
  const addBook = async (newBook: NewBook): Promise<Book> => {
    const created = await booksService.createBook(newBook, requireToken()); // SOLUTION EC18 - étape 4 ; lève une erreur si refusé
    setBooks((prev) => [...prev, created]);
    return created;
  };

  // SOLUTION EC15 - étape 6 : DELETE, puis retrait du livre de la liste une fois la suppression confirmée
  const deleteBook = async (id: number): Promise<void> => {
    await booksService.deleteBook(id, requireToken()); // SOLUTION EC18 - étape 4 ; lève une erreur si refusé
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  // SOLUTION EC18 - étapes 4 et 5 : mise à jour pessimiste ; après le 204 (sans corps), le livre relu sur le serveur
  // remplace l'ancien dans la liste et il est renvoyé à la page
  const changeBorrower = async (id: number, request: (id: number, token: string) => Promise<void>): Promise<Book> => {
    await request(id, requireToken()); // lève une erreur si refusé (403, 409...)
    const updated = await booksService.getBook(id);
    setBooks((prev) => prev.map((book) => (book.id === id ? updated : book)));
    return updated;
  };

  const borrowBook = (id: number) => changeBorrower(id, booksService.borrowBook); // SOLUTION EC18 - étape 4
  const returnBook = (id: number) => changeBorrower(id, booksService.returnBook); // SOLUTION EC18 - étape 4

  return { books, loading, error, addBook, deleteBook, borrowBook, returnBook };
};
