import { useEffect, useState } from "react";
import * as usersService from "../services/users.service";

export const useFavorites = (token: string | null) => {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [favoritesError, setFavoritesError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let ignore = false; // ignore une réponse arrivée après un changement de compte

    usersService
      .getFavorites(token)
      .then((recipes) => {
        if (!ignore) setFavoriteIds(recipes.map((recipe) => recipe.id));
      })
      .catch((err: unknown) => {
        if (!ignore) setFavoritesError(err instanceof Error ? err.message : "Erreur inconnue");
      });

    return () => {
      ignore = true;
    };
  }, [token]); 

  const toggleFavorite = async (recipeId: number) => {
    if (!token) return;
    setFavoritesError(null);
    try {
      if (favoriteIds.includes(recipeId)) {
        await usersService.removeFavorite(recipeId, token);
        setFavoriteIds((prev) => prev.filter((id) => id !== recipeId));
      } else {
        await usersService.addFavorite(recipeId, token);
        setFavoriteIds((prev) => [...prev, recipeId]);
      }
    } catch (err) {
      setFavoritesError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  const isFavorite = (recipeId: number) => token !== null && favoriteIds.includes(recipeId);

  
  const visibleFavoriteIds = token === null ? [] : favoriteIds;

  return { favoriteIds: visibleFavoriteIds, favoritesError, toggleFavorite, isFavorite };
};