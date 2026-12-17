// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useEffect, useState } from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import * as recipesService from "../services/recipes.service";
import { getErrorMessage } from "../utils/errors";

/** ViewModel de la liste des recettes : appelé une seule fois, dans App (séance 19) */
// SOLUTION S24 - étape 2 : le hook reçoit le token de useAuth, comme une prop
export const useRecipes = (token: string | null) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Chargement au démarrage : synchronisation avec le serveur (séance 21) ; GET /recipes est public
  useEffect(() => {
    recipesService
      .getRecipes()
      .then((data) => setRecipes(data))
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // SOLUTION S24 - étape 2 : les pages protégées redirigent déjà vers /login, mais TypeScript exige un token
  const requireToken = (): string => {
    if (!token) throw new Error("Vous devez être connecté");
    return token;
  };

  // SOLUTION S24 - étape 2 : mise à jour pessimiste, l'état change après la confirmation du serveur
  const addRecipe = async (newRecipe: NewRecipe): Promise<Recipe> => {
    const created = await recipesService.createRecipe(newRecipe, requireToken());
    setRecipes((prev) => [...prev, created]);
    return created; // id et auteur attribués par le backend
  };

  // SOLUTION S24 - étape 5 : PUT renvoie 204 sans corps, la recette est complétée avec ce qui a été envoyé
  const updateRecipe = async (id: number, recipe: NewRecipe): Promise<void> => {
    await recipesService.updateRecipe(id, recipe, requireToken());
    setRecipes((prev) => prev.map((current) => (current.id === id ? { ...current, ...recipe } : current)));
  };

  // SOLUTION S24 - étape 2 : suppression sur le serveur d'abord ; une erreur (403, 404) laisse l'état intact
  const deleteRecipe = async (id: number): Promise<void> => {
    await recipesService.deleteRecipe(id, requireToken());
    setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };

  return { recipes, loading, error, addRecipe, updateRecipe, deleteRecipe };
};
