// SOLUTION EC18 - étape 6 : fichier ajouté (ViewModel de la page « Mes emprunts », rechargée à chaque affichage)
import { useEffect, useState } from "react";
import type { Book } from "../models/book";
import * as usersService from "../services/users.service";
import { errorMessage } from "../utils/errors";

export const useLoans = (token: string | null) => {
  const [loans, setLoans] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return; // personne n'est connecté : la page redirige vers /login
    usersService
      .getLoans(token)
      .then(setLoans)
      .catch((err: unknown) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [token]);

  return { loans, loading, error };
};
