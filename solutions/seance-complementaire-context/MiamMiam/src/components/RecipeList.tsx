import { Grid } from "@mui/material";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";
import RecipeCard from "./RecipeCard";

interface RecipeListProps {
  // SOLUTION Context - étape 3 : plus de prop isLoggedIn ; RecipeList ne faisait que la transmettre
  // à RecipeCard sans l'utiliser (prop drilling), RecipeCard lit maintenant le contexte
  recipes: Recipe[];
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const RecipeList = ({ recipes, categories, isFavorite, onToggleFavorite }: RecipeListProps) => (
  <Grid container spacing={2}>
    {recipes.map((recipe) => (
      // key sur l'élément renvoyé par map : l'id, unique et stable (séance 10)
      <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
        {/* SOLUTION Context - étape 3 : plus de isLoggedIn transmis à RecipeCard */}
        <RecipeCard
          recipe={recipe}
          categoryName={categories.find((category) => category.id === recipe.categoryId)?.name}
          isFavorite={isFavorite(recipe.id)}
          onToggleFavorite={onToggleFavorite}
        />
      </Grid>
    ))}
  </Grid>
);

export default RecipeList;
