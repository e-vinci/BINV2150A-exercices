import { useEffect, useState } from "react";
import type { Recipe } from "../models/recipe";
import { getRecipes } from "../services/recipes.service";

export const useMyRecipes = (authorId: number | null) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authorId === null) return; 
    let ignore = false;

    getRecipes({ search: "", categoryId: null, authorId })
      .then((data) => {
        if (!ignore) setRecipes(data);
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
  }, [authorId]);

  return { recipes, loading, error };
};