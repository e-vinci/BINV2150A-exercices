import { Typography } from "@mui/material";
import { Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import type { Recipe } from "../models/recipe";

interface FavoritesPageProps {
  isLoggedIn: boolean;
  recipes: Recipe[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

const FavoritesPage = ({
  isLoggedIn,
  recipes,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) => {
  if (!isLoggedIn) return <Navigate to="/login" replace />;

  const favorites = recipes.filter((recipe) => favoriteIds.includes(recipe.id));

  return (
    <>
      <Typography variant="h5">Mes favoris</Typography>
      {favorites.length === 0 ? (
        <Typography>Vous n'avez pas encore de favoris.</Typography>
      ) : (
        <RecipeList
          recipes={favorites}
          
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </>
  );
};

export default FavoritesPage;