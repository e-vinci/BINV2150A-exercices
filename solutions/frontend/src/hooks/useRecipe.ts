import { useEffect, useState } from "react";
import type { Recipe } from "../models/recipe";
import { getRecipe } from "../services/recipes.service";

export const useRecipe = (id: number) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false; // ignore une réponse devenue inutile

    getRecipe(id)
      .then((data) => {
        if (!ignore) setRecipe(data);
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

  return { recipe, loading, error };
};