// SOLUTION S24 - étape 8 : fichier ajouté (page « Mes recettes », GET /recipes?authorId=...)
import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { Link, Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import { useAuthorRecipes } from "../hooks/useAuthorRecipes";
import type { Category } from "../models/category";
import type { User } from "../models/user";

interface MyRecipesPageProps {
  isLoggedIn: boolean;
  user: User | null;
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const MyRecipesPage = ({ isLoggedIn, user, categories, isFavorite, onToggleFavorite }: MyRecipesPageProps) => {
  // user vaut null le temps que GET /auth/me réponde : le hook attend alors son id
  const { recipes, loading, error } = useAuthorRecipes(user?.id ?? null);

  if (!isLoggedIn) return <Navigate to="/login" replace />;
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

export default MyRecipesPage;
