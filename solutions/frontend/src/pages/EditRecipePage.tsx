import { Button, CircularProgress, Typography } from "@mui/material";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import RecipeForm from "../components/RecipeForm";
import { useRecipe } from "../hooks/useRecipe";
import type { Category } from "../models/category";
import type { NewRecipe } from "../models/recipe";

interface EditRecipePageProps {
    isLoggedIn: boolean;
    categories: Category[];
    onUpdate: (id: number, recipe: NewRecipe) => Promise<void>;
}

const EditRecipePage = ({ isLoggedIn, categories, onUpdate }: EditRecipePageProps) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { recipe, loading, error } = useRecipe(Number(id));

    if (!isLoggedIn) return <Navigate to="/login" replace />;
    if (loading) return <CircularProgress />;

    if (error || !recipe) {
        return (
            <>
                <Typography>Recette introuvable.</Typography>
                <Button component={Link} to="/">Retour aux recettes</Button>
            </>
        );
    }

    const handleUpdate = async (newRecipe: NewRecipe): Promise<void> => {
        await onUpdate(recipe.id, newRecipe);
        navigate(`/recipes/${recipe.id}`);
    };

    return (
        <>
            <RecipeForm key={recipe.id} recipe={recipe} categories={categories} onSubmit={handleUpdate} />
            <Button onClick={() => navigate(-1)}>Annuler</Button>
        </>
    );
};

export default EditRecipePage;