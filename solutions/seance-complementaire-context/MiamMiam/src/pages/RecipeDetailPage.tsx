import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Alert, Button, CircularProgress, Stack } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import FavoriteButton from "../components/FavoriteButton";
import RecipeDetail from "../components/RecipeDetail";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3
import { useRecipe } from "../hooks/useRecipe";
import type { Category } from "../models/category";
import { getErrorMessage } from "../utils/errors";
import { canManageRecipe } from "../utils/permissions";

interface RecipeDetailPageProps {
  // SOLUTION Context - étape 3 : plus de props user ni isLoggedIn, la page lit le contexte
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
  onDelete: (id: number) => Promise<void>; // La suppression attend le serveur
}

const RecipeDetailPage = ({ categories, isFavorite, onToggleFavorite, onDelete }: RecipeDetailPageProps) => {
  // SOLUTION Context - étape 3 : avant les return conditionnels, comme tout hook (séance 19)
  const { token, user } = useAuthContext();
  const { id } = useParams(); // toujours une chaîne : /recipes/abc donne NaN, refusé par le backend (400)
  const navigate = useNavigate();
  const { recipe, loading, error } = useRecipe(Number(id));
  const [deleteError, setDeleteError] = useState<string | null>(null);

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

  // DELETE /recipes/:id, puis retour à la liste sans pouvoir revenir ici
  const handleDelete = async () => {
    try {
      await onDelete(recipe.id);
      navigate("/", { replace: true });
    } catch (err) {
      setDeleteError(getErrorMessage(err)); // « Vous n'êtes pas l'auteur de cette recette »…
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", alignItems: "center" }}>
        {/* Un lien vers / plutôt que navigate(-1), qui quitterait le site si la page a été ouverte directement */}
        <Button component={Link} to="/" startIcon={<ArrowBackIcon />}>
          Retour aux recettes
        </Button>
        {/* SOLUTION Context - étape 3 : token, lu dans le contexte, remplace la prop isLoggedIn */}
        {token && (
          <FavoriteButton isFavorite={isFavorite(recipe.id)} onToggle={() => onToggleFavorite(recipe.id)} />
        )}
        {/* Boutons masqués si l'utilisateur n'est ni l'auteur ni un administrateur ; le backend refuse aussi (403) */}
        {/* SOLUTION Context - étape 3 : user vient maintenant du contexte */}
        {canManageRecipe(user, recipe) && (
          <>
            {/* Lien vers la page de modification */}
            <Button component={Link} to={`/recipes/${recipe.id}/edit`} startIcon={<EditIcon />}>
              Modifier
            </Button>
            <Button color="error" onClick={handleDelete} startIcon={<DeleteIcon />}>
              Supprimer
            </Button>
          </>
        )}
      </Stack>
      {deleteError && <Alert severity="error">{deleteError}</Alert>}
      {/* key : une autre recette repart de zéro (portions, minuteur) au lieu de garder ces états (séance 16) */}
      <RecipeDetail
        key={recipe.id}
        recipe={recipe}
        categoryName={categories.find((category) => category.id === recipe.categoryId)?.name}
      />
    </Stack>
  );
};

export default RecipeDetailPage;
