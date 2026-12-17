// Page « Mes favoris »
import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { Link, Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";

interface FavoritesPageProps {
  // SOLUTION Context - étape 3 : plus de prop isLoggedIn, la page lit le token dans le contexte
  recipes: Recipe[]; // les recettes favorites de l'utilisateur connecté, calculées dans App
  loading: boolean;
  error: string | null;
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const FavoritesPage = ({ recipes, loading, error, categories, isFavorite, onToggleFavorite }: FavoritesPageProps) => {
  const { token } = useAuthContext(); // SOLUTION Context - étape 3

  if (!token) return <Navigate to="/login" replace />; // SOLUTION Context - étape 3 : token remplace isLoggedIn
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
        // SOLUTION Context - étape 3 : plus de isLoggedIn transmis, RecipeCard lit le contexte
        <RecipeList
          recipes={recipes}
          categories={categories}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </Stack>
  );
};

export default FavoritesPage;
