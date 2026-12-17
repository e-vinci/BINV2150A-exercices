import { useEffect, useState } from "react";
import { loadFavorites, saveFavorites } from "../utils/storage";

export const useFavorites = () => {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => loadFavorites());

  useEffect(() => saveFavorites(favoriteIds), [favoriteIds]);

  const toggleFavorite = (recipeId: number) =>
    setFavoriteIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );

  const isFavorite = (recipeId: number) => favoriteIds.includes(recipeId);

  return { favoriteIds, toggleFavorite, isFavorite };
};