// SOLUTION EC15 - étape 5 : fichier ajouté (ViewModel de la page d'un livre : le livre est chargé avec getBook)
import { useEffect, useState } from "react";
import type { Book } from "../models/book";
import * as booksService from "../services/books.service";
import { errorMessage } from "../utils/errors";

export const useBook = (id: number) => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Ignore une réponse devenue inutile : l'id a changé ou la page a été quittée (séance 21, requêtes concurrentes)
    let ignore = false;
    booksService
      .getBook(id)
      .then((data) => {
        if (!ignore) setBook(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(errorMessage(err)); // « Livre introuvable » pour un id inconnu (404)
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  // SOLUTION EC18 - étape 5 : setBook permet à la page d'afficher le livre renvoyé après un emprunt ou un retour
  return { book, loading, error, setBook };
};
