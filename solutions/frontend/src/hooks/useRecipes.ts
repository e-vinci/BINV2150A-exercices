import {useEffect, useState} from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import { createRecipe,deleteRecipe as deleteRecipeRequest,getRecipes, type RecipeFilters } from "../services/recipes.service";

export const useRecipes = (filters: RecipeFilters) => {
   const { search, categoryId } = filters;
    const [recipes, setRecipes] = useState<Recipe[]>([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
    let ignore = false;

    getRecipes({ search, categoryId })
      .then((data) => {
        if (!ignore) {
          setRecipes(data);
          setError(null);
        }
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
  }, [search, categoryId]);

  
  const addRecipe = async (newRecipe: NewRecipe): Promise<number> => {
  const created = await createRecipe(newRecipe);
  setRecipes((prev) => [...prev, created]);
  return created.id;
  };

  const deleteRecipe = async (id: number): Promise<void> => {
    await deleteRecipeRequest(id);
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  return {recipes, loading, error, addRecipe, deleteRecipe}
}