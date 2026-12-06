import {useEffect, useState} from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import { createRecipe,getRecipes } from "../services/recipes.service";

export const useRecipes = () => {
    const [recipes, setRecipes] = useState<Recipe[]>([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      getRecipes()
        .then((data) =>setRecipes(data))
        .catch((err : unknown) =>
        setError (err instanceof Error ? err.message : "Error inconnue")
      )
      .finally(() => setLoading(false));

    }, []);

  
  const addRecipe = async (newRecipe: NewRecipe): Promise<number> => {
  const created = await createRecipe(newRecipe);
  setRecipes((prev) => [...prev, created]);
  return created.id;
  };

  const deleteRecipe = (id: number) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  return {recipes, loading, error, addRecipe, deleteRecipe}
}