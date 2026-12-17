import { useEffect, useState } from "react";
import type { Book } from "../models/book";
import { getBook } from "../services/books.service";

export const useBook = (id: number) => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    getBook(id)
      .then((data) => {
        if (!ignore) setBook(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(err instanceof Error ? err.message : "Erreur inconnue");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  return { book, setBook, loading, error };   
};