import { useEffect, useState } from "react";
import { Button, Chip, Typography } from "@mui/material";
import { useSearchParams } from "react-router";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import type { Recipe } from "../models/recipe";

interface HomePageProps {
  recipes: Recipe[];
  favoritesOnly: boolean;
  onFavoritesOnlyChange: (favoritesOnly: boolean) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

const HomePage = ({ recipes, favoritesOnly, onFavoritesOnlyChange, favoriteIds, onToggleFavorite }: HomePageProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  const query = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const categoryId = category === "" ? null : Number(category);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSearch = (value: string) => {
    setSearchParams({ search: value, category });
  };

  const handleCategoryChange = (newCategoryId: number | null) => {
    setSearchParams({ search: query, category: newCategoryId === null ? "" : String(newCategoryId) });
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const text = `${recipe.title} ${recipe.description}`.toLowerCase();
    if (!text.includes(debouncedQuery.toLowerCase())) return false;
    if (categoryId !== null && recipe.categoryId !== categoryId) return false;
    if (favoritesOnly && !favoriteIds.includes(recipe.id)) return false;
    return true;
  });

  const resetFilters = () => {
    setSearchParams({});
    onFavoritesOnlyChange(false);
  };

  return (
    <>
      <SearchBar value={query} onChange={handleSearch} />
      {query !== debouncedQuery && <Typography>Recherche…</Typography>}
      <CategoryFilter selectedId={categoryId} onSelect={handleCategoryChange} />
      <Chip
        label="Favoris uniquement"
        color={favoritesOnly ? "primary" : "default"}
        onClick={() => onFavoritesOnlyChange(!favoritesOnly)}
      />
      <Typography>{filteredRecipes.length} recette(s)</Typography>
      {filteredRecipes.length === 0 && (
        <>
          <Typography>Aucune recette ne correspond à votre recherche</Typography>
          <Button onClick={resetFilters}>Réinitialiser les filtres</Button>
        </>
      )}
      <RecipeList recipes={filteredRecipes} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
    </>
  );
};

export default HomePage;