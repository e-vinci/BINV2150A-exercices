// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useSearchParams } from "react-router";
import type { Recipe } from "../models/recipe";
import { useDebouncedValue } from "./useDebouncedValue";

/**
 * Recherche et filtres de la page d'accueil, stockés dans l'URL (/?search=tarte&categoryId=3&favorites=1) :
 * partageables, conservés au rechargement, et « Précédent » revient aux filtres précédents (séance 16).
 */
export const useRecipeFilters = (recipes: Recipe[], isFavorite: (recipeId: number) => boolean) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const categoryParam = searchParams.get("categoryId");
  const categoryId = categoryParam === null ? null : Number(categoryParam); // null : toutes les catégories
  const favoritesOnly = searchParams.get("favorites") === "1";

  // La liste ne suit la recherche qu'après 300 ms sans frappe (séance 18)
  const debouncedSearch = useDebouncedValue(search, 300);
  const isSearching = search !== debouncedSearch; // valeur dérivée, pas de nouvel état

  // setSearchParams remplace TOUS les paramètres : on part d'une copie des paramètres actuels (séance 16)
  const setFilter = (name: string, value: string, replace = false) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === "") next.delete(name);
        else next.set(name, value);
        return next;
      },
      { replace },
    );

  const filteredRecipes = recipes.filter(
    (recipe) =>
      `${recipe.title} ${recipe.description}`.toLowerCase().includes(debouncedSearch.toLowerCase()) &&
      (categoryId === null || recipe.categoryId === categoryId) &&
      (!favoritesOnly || isFavorite(recipe.id)),
  );

  return {
    search,
    categoryId,
    favoritesOnly,
    isSearching,
    filteredRecipes,
    // replace pour la recherche : une entrée d'historique par frappe rendrait « Précédent » inutilisable
    setSearch: (value: string) => setFilter("search", value, true),
    setCategoryId: (id: number | null) => setFilter("categoryId", id === null ? "" : String(id)),
    setFavoritesOnly: (value: boolean) => setFilter("favorites", value ? "1" : ""),
    resetFilters: () => setSearchParams({}),
  };
};
