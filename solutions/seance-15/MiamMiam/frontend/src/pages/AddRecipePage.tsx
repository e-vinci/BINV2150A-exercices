import { Typography } from "@mui/material";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";

interface AddRecipePageProps {
  onAdd: (recipe: NewRecipe) => void;
}

const AddRecipePage = ({ onAdd }: AddRecipePageProps) => {
  return (
    <>
      <Typography variant="h4" component="h1">
        Ajouter une recette
      </Typography>
      <RecipeForm onAdd={onAdd} />
    </>
  );
};

export default AddRecipePage;