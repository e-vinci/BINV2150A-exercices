import { useEffect } from "react";
import { Button, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";

interface AddRecipePageProps {
  onAdd: (recipe: NewRecipe) => number;
}

const AddRecipePage = ({ onAdd }: AddRecipePageProps) => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  const handleAdd = (newRecipe: NewRecipe) => {
    const id = onAdd(newRecipe);
    navigate(`/recipes/${id}`);
  };

  return (
    <>
      <Typography variant="h4" component="h1">
        Ajouter une recette
      </Typography>
      <RecipeForm onAdd={handleAdd} />
      <Button onClick={() => navigate(-1)}>Annuler</Button>
    </>
  );
};

export default AddRecipePage;