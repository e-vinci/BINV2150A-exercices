// SOLUTION S24 - étape 8 : fichier ajouté (les recettes d'un auteur, filtrées par le serveur)
import { useEffect, useState } from "react";
import type { Recipe } from "../models/recipe";
import { getRecipes } from "../services/recipes.service";
import { getErrorMessage } from "../utils/errors";

/** GET /recipes?authorId=... ; authorId vaut null tant que l'utilisateur connecté n'est pas chargé */
export const useAuthorRecipes = (authorId: number | null) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authorId === null) return; // GET /auth/me pas encore terminé : le chargement continue
    getRecipes({ authorId })
      .then((data) => setRecipes(data))
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [authorId]);

  return { recipes, loading, error };
};
