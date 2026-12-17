// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { Alert, Button, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import { useRecipeDraft } from "../hooks/useRecipeDraft";
import type { Category } from "../models/category";
import type { NewRecipe, Recipe } from "../models/recipe";
import { getErrorMessage } from "../utils/errors";

interface AddRecipePageProps {
  isLoggedIn: boolean;
  categories: Category[];
  onAdd: (recipe: NewRecipe) => Promise<Recipe>; // SOLUTION S24 - étape 3 : addRecipe attend la réponse du serveur
}

const AddRecipePage = ({ isLoggedIn, categories, onAdd }: AddRecipePageProps) => {
  const navigate = useNavigate();
  const { draft, setDraft, clearDraft } = useRecipeDraft();
  const [error, setError] = useState<string | null>(null); // SOLUTION S24 - étape 3

  // Page protégée : Navigate redirige dès qu'il est affiché (séance 23)
  if (!isLoggedIn) return <Navigate to="/login" replace />;

  // SOLUTION S24 - étape 3 : POST /recipes, puis la page de la recette créée (id attribué par le backend)
  const handleAdd = async (newRecipe: NewRecipe) => {
    try {
      const created = await onAdd(newRecipe);
      clearDraft(); // la recette existe : le brouillon n'a plus de raison d'être
      navigate(`/recipes/${created.id}`);
    } catch (err) {
      setError(getErrorMessage(err)); // « La recette est invalide »…
    }
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1">
        Ajouter une recette
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <RecipeForm
        categories={categories}
        form={draft}
        onChange={setDraft}
        onSubmit={handleAdd}
        submitLabel="Créer la recette"
      >
        <Button onClick={clearDraft}>Effacer le brouillon</Button>
        <Button onClick={() => navigate(-1)}>Annuler</Button>
      </RecipeForm>
    </Stack>
  );
};

export default AddRecipePage;
