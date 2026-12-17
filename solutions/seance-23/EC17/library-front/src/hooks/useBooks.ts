// SOLUTION EC15 - étapes 4 et 6 : fichier ajouté (ViewModel de la liste des livres, appelé une seule fois dans App)
import { useEffect, useState } from "react";
import type { Book, NewBook } from "../models/book";
import * as booksService from "../services/books.service";
import { errorMessage } from "../utils/errors";

export const useBooks = () => {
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

  // SOLUTION EC15 - étape 6 : POST, puis ajout à la liste du livre renvoyé par l'API (avec son id)
  const addBook = async (newBook: NewBook): Promise<Book> => {
    const created = await booksService.createBook(newBook); // lève une erreur si refusé
    setBooks((prev) => [...prev, created]);
    return created;
  };

  // SOLUTION EC15 - étape 6 : DELETE, puis retrait du livre de la liste une fois la suppression confirmée
  const deleteBook = async (id: number): Promise<void> => {
    await booksService.deleteBook(id); // lève une erreur si refusé
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  return { books, loading, error, addBook, deleteBook };
};
