import { Alert, CircularProgress, Typography } from "@mui/material";
import { Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import { useMyRecipes } from "../hooks/useMyRecipes";
import type { User } from "../models/user";

interface MyRecipesPageProps {
  isLoggedIn: boolean;
  user: User | null;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

const MyRecipesPage = ({ isLoggedIn, user, favoriteIds, onToggleFavorite }: MyRecipesPageProps) => {
  const { recipes, loading, error } = useMyRecipes(user?.id ?? null);

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">Impossible de charger vos recettes : {error}</Alert>;

  return (
    <>
      <Typography variant="h5">Mes recettes</Typography>
      {recipes.length === 0 ? (
        <Typography>Vous n'avez pas encore créé de recette.</Typography>
      ) : (
        <RecipeList
          recipes={recipes}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </>
  );
};

export default MyRecipesPage;