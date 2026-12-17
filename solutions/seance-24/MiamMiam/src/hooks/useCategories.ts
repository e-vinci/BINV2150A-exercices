// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useEffect, useState } from "react";
import type { Category } from "../models/category";
import { getCategories } from "../services/categories.service";
import { getErrorMessage } from "../utils/errors";

/** Même modèle que useRecipes : chargement, erreur, données (séance 21) */
export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
};
