import { useEffect, useState } from "react";
import type { Book } from "../models/book";
import { getMyLoans } from "../services/books.service";

export const useMyLoans = (token: string | null) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token === null) return;
    let ignore = false;

    getMyLoans(token)
      .then((data) => {
        if (!ignore) setBooks(data);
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
  }, [token]);

  return { books, loading, error };
};