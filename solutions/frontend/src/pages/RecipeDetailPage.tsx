
import RecipeDetail from "../components/RecipeDetail";

import { Link, useNavigate, useParams } from "react-router";
import { Button, CircularProgress, Typography } from "@mui/material";
import { useEffect } from "react";
import CookingTimer from "../components/CookingTimer";

import { useRecipe } from "../hooks/useRecipe";


interface RecipeDetailPageProps {

    onDelete: (id: number) => void;
}

const RecipeDetailPage = ({ onDelete }: RecipeDetailPageProps) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { recipe, loading, error } = useRecipe(Number(id));
    const title = recipe?.title;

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

    


    const handleDelete = () => {
        onDelete(recipe.id);
        navigate("/");
    }

    return (
        <>
            <Button onClick={() => navigate(-1)}>Retour</Button>
            <RecipeDetail recipe={recipe} />
            <CookingTimer key={recipe.id} durationMinutes={recipe.cookTime} />
            <Button color="error" onClick={handleDelete}>Suprimer</Button>
        </>

    )

};

export default RecipeDetailPage