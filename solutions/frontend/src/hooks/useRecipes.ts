import {useEffect, useState} from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import { createRecipe,deleteRecipe as deleteRecipeRequest,getRecipes, type RecipeFilters,updateRecipe as updateRecipeRequest  } from "../services/recipes.service";

export const useRecipes = (filters: RecipeFilters, token: string | null) => {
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

  
  const addRecipe = async (newRecipe: NewRecipe): Promise<Recipe> => {
  if (!token) throw new Error("Vous devez être connecté");
  const created = await createRecipe(newRecipe,token);
  setRecipes((prev) => [...prev, created]);
  return created;
  };

  const deleteRecipe = async (id: number): Promise<void> => {
    if (!token) throw new Error("Vous devez être connecté");
    await deleteRecipeRequest(id,token);
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  

const updateRecipe = async (id: number, newRecipe: NewRecipe): Promise<void> => {
  if (!token) throw new Error("Vous devez être connecté");
  await updateRecipeRequest(id, newRecipe, token);
  setRecipes((prev) => prev.map((r) => (r.id === id ? { ...r, ...newRecipe } : r)));
};

return { recipes, loading, error, addRecipe, updateRecipe, deleteRecipe };

  
}