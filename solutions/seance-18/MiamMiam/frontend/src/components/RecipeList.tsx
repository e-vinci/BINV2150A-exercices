import { Grid } from "@mui/material";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../models/recipe";

interface RecipeListProps {
  recipes: Recipe[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

const RecipeList = ({ recipes, favoriteIds, onToggleFavorite }: RecipeListProps) => {
  return (
    <Grid container spacing={2}>
      {recipes.map((recipe) => (
        <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <RecipeCard
            recipe={recipe}
            isFavorite={favoriteIds.includes(recipe.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default RecipeList;