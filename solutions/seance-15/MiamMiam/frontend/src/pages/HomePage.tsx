import { Button, Chip, Typography } from "@mui/material";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import type { Recipe } from "../models/recipe";

interface HomePageProps {
  recipes: Recipe[];
  query: string;
  onQueryChange: (query: string) => void;
  categoryId: number | null;
  onCategoryChange: (categoryId: number | null) => void;
  favoritesOnly: boolean;
  onFavoritesOnlyChange: (favoritesOnly: boolean) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  onDelete: (id: number) => void;
}

const HomePage = ({
  recipes,
  query,
  onQueryChange,
  categoryId,
  onCategoryChange,
  favoritesOnly,
  onFavoritesOnlyChange,
  favoriteIds,
  onToggleFavorite,
  onDelete,
}: HomePageProps) => {
  const filteredRecipes = recipes.filter((recipe) => {
    const text = `${recipe.title} ${recipe.description}`.toLowerCase();
    if (!text.includes(query.toLowerCase())) return false;
    if (categoryId !== null && recipe.categoryId !== categoryId) return false;
    if (favoritesOnly && !favoriteIds.includes(recipe.id)) return false;
    return true;
  });

  const resetFilters = () => {
    onQueryChange("");
    onCategoryChange(null);
    onFavoritesOnlyChange(false);
  };

  return (
    <>
      <SearchBar value={query} onChange={onQueryChange} />
      <CategoryFilter selectedId={categoryId} onSelect={onCategoryChange} />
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
      <RecipeList
        recipes={filteredRecipes}
        onDelete={onDelete}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  );
};

export default HomePage;