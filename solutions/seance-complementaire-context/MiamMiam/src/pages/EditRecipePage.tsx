// Modification d'une recette avec PUT /recipes/:id
import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import RecipeForm from "../components/RecipeForm";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3
import { useRecipe } from "../hooks/useRecipe";
import type { Category } from "../models/category";
import type { NewRecipe } from "../models/recipe";
import type { RecipeFormData } from "../models/recipeForm";
import { getErrorMessage } from "../utils/errors";
import { toRecipeFormData } from "../utils/recipeForm";

interface EditRecipePageProps {
  // SOLUTION Context - étape 3 : plus de prop isLoggedIn, la page lit le token dans le contexte
  categories: Category[];
  onUpdate: (id: number, recipe: NewRecipe) => Promise<void>;
}

const EditRecipePage = ({ categories, onUpdate }: EditRecipePageProps) => {
  const { token } = useAuthContext(); // SOLUTION Context - étape 3
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipe, loading, error } = useRecipe(Number(id));
  // null tant que l'utilisateur n'a rien modifié : le formulaire affiche alors la recette chargée.
  // Pas d'effet pour copier la recette dans l'état quand elle arrive (valeur dérivée, séance 17)
  const [edited, setEdited] = useState<RecipeFormData | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Réservée aux utilisateurs connectés ; l'auteur ou un admin est vérifié par le backend (403)
  if (!token) return <Navigate to="/login" replace />; // SOLUTION Context - étape 3 : token remplace isLoggedIn
  if (loading) return <CircularProgress />;
  if (!recipe) {
    return (
      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
        <Alert severity="error">{error}</Alert>
        <Button component={Link} to="/">
          Retour aux recettes
        </Button>
      </Stack>
    );
  }

  const handleUpdate = async (newRecipe: NewRecipe) => {
    try {
      // Le formulaire ne gère pas les tags : on renvoie ceux de la recette pour que PUT ne les efface pas
      await onUpdate(recipe.id, { ...newRecipe, tags: recipe.tags });
      // replace : « Précédent » depuis la recette ne rouvre pas le formulaire déjà envoyé
      navigate(`/recipes/${recipe.id}`, { replace: true });
    } catch (err) {
      setSaveError(getErrorMessage(err)); // « Vous n'êtes pas l'auteur de cette recette »…
    }
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1">
        Modifier « {recipe.title} »
      </Typography>
      {saveError && <Alert severity="error">{saveError}</Alert>}
      <RecipeForm
        categories={categories}
        form={edited ?? toRecipeFormData(recipe)}
        onChange={setEdited}
        onSubmit={handleUpdate}
        submitLabel="Enregistrer"
      >
        <Button component={Link} to={`/recipes/${recipe.id}`}>
          Annuler
        </Button>
      </RecipeForm>
    </Stack>
  );
};

export default EditRecipePage;
