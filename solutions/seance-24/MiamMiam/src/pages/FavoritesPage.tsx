// SOLUTION S24 - étape 6 : fichier ajouté (page « Mes favoris »)
import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { Link, Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";

interface FavoritesPageProps {
  isLoggedIn: boolean;
  recipes: Recipe[]; // les recettes favorites de l'utilisateur connecté, calculées dans App
  loading: boolean;
  error: string | null;
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const FavoritesPage = ({ isLoggedIn, recipes, loading, error, categories, isFavorite, onToggleFavorite }: FavoritesPageProps) => {
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">Impossible de charger les recettes : {error}</Alert>;

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Mes favoris
      </Typography>
      {recipes.length === 0 ? (
        <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
          <Typography>Aucune recette favorite pour le moment.</Typography>
          <Button variant="outlined" component={Link} to="/">
            Parcourir les recettes
          </Button>
        </Stack>
      ) : (
        <RecipeList
          recipes={recipes}
          categories={categories}
          isLoggedIn={isLoggedIn}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </Stack>
  );
};

export default FavoritesPage;
