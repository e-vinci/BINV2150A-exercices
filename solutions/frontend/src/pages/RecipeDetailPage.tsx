
import RecipeDetail from "../components/RecipeDetail";

import { Link, useNavigate, useParams } from "react-router";
import { Alert, Button, CircularProgress, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import CookingTimer from "../components/CookingTimer";
import { useRecipe } from "../hooks/useRecipe";
import type { User } from "../models/user";


interface RecipeDetailPageProps {
    user: User | null;
    onDelete: (id: number) => Promise<void>;
}

const RecipeDetailPage = ({ user, onDelete }: RecipeDetailPageProps) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { recipe, loading, error } = useRecipe(Number(id));
    const title = recipe?.title;
    const [deleteError, setDeletError] = useState("")

    useEffect(() => {
        if (!title) return;
        document.title = `${title} - MiamMiam`;
        return () => { document.title = "MiamMiam" };
    }, [title]);

    if (loading) return <CircularProgress />;

    if (error || !recipe) {
        return (<>
            <Typography>Recette introuvable.</Typography>
            <Button component={Link} to="/">Retour aux recettes</Button>
        </>);
    }

    const canDelete =
        user !== null && (user.id === recipe.authorId || user.role === "admin");



    const handleDelete = async () => {
        try {
            await onDelete(recipe.id);
            navigate("/");
        } catch (err) {
            setDeletError(err instanceof Error ? err.message : "Impossible de supprimer la recette.")
        }

    }


    return (
        <>
            <Button onClick={() => navigate(-1)}>Retour</Button>
            <RecipeDetail recipe={recipe} />
            <CookingTimer key={recipe.id} durationMinutes={recipe.cookTime} />
            {canDelete && (
                <>
                <Button component={Link} to={`/recipes/${recipe.id}/edit`}>Modifier</Button>                                                          
                <Button color="error" onClick={handleDelete}>Supprimer</Button>
                </>
            )}

            
            {deleteError !== "" && <Alert severity="error">{deleteError}</Alert>}
        </>

    )

};

export default RecipeDetailPage