// Page « Mes recettes », GET /recipes?authorId=...
import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { Link, Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3
import { useAuthorRecipes } from "../hooks/useAuthorRecipes";
import type { Category } from "../models/category";

interface MyRecipesPageProps {
  // SOLUTION Context - étape 3 : plus de props isLoggedIn ni user, la page lit le contexte
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const MyRecipesPage = ({ categories, isFavorite, onToggleFavorite }: MyRecipesPageProps) => {
  const { token, user } = useAuthContext(); // SOLUTION Context - étape 3
  // user vaut null le temps que GET /auth/me réponde : le hook attend alors son id
  const { recipes, loading, error } = useAuthorRecipes(user?.id ?? null);

  if (!token) return <Navigate to="/login" replace />; // SOLUTION Context - étape 3 : token remplace isLoggedIn
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">Impossible de charger vos recettes : {error}</Alert>;

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Mes recettes
      </Typography>
      {recipes.length === 0 ? (
        <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
          <Typography>Vous n'avez encore publié aucune recette.</Typography>
          <Button variant="outlined" component={Link} to="/recipes/new">
            Ajouter une recette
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

export default MyRecipesPage;
