// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { Grid } from "@mui/material";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";
import RecipeCard from "./RecipeCard";

interface RecipeListProps {
  recipes: Recipe[];
  categories: Category[];
  isLoggedIn: boolean;
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const RecipeList = ({ recipes, categories, isLoggedIn, isFavorite, onToggleFavorite }: RecipeListProps) => (
  <Grid container spacing={2}>
    {recipes.map((recipe) => (
      // key sur l'élément renvoyé par map : l'id, unique et stable (séance 10)
      <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
        <RecipeCard
          recipe={recipe}
          categoryName={categories.find((category) => category.id === recipe.categoryId)?.name}
          isLoggedIn={isLoggedIn}
          isFavorite={isFavorite(recipe.id)}
          onToggleFavorite={onToggleFavorite}
        />
      </Grid>
    ))}
  </Grid>
);

export default RecipeList;
