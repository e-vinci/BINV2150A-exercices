// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useEffect, useState } from "react";
import type { Recipe } from "../models/recipe";
import { getRecipe } from "../services/recipes.service";
import { getErrorMessage } from "../utils/errors";

/** Une recette chargée avec GET /recipes/:id, pour les pages de détail et de modification (séance 21) */
export const useRecipe = (id: number) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Si l'id change ou si la page est quittée, la réponse devenue inutile est ignorée (séance 21)
    let ignore = false;
    getRecipe(id)
      .then((data) => {
        if (!ignore) setRecipe(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(getErrorMessage(err));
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
