import { useEffect, useState } from "react";
import type { Book } from "../models/book";
import { getBooks } from "../services/books.service";

export const useBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getBooks()
      .then((data) => setBooks(data))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Erreur inconnue")
      )
      .finally(() => setLoading(false));
  }, []);

  return { books, loading, error };
};