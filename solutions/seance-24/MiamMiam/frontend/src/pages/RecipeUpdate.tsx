import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { Category } from "../models/category";
import type { NewRecipe, Recipe } from "../models/recipe";
import type { User } from "../models/user";
import { getRecipe } from "../services/recipes.service";

export interface RecipeUpdateProps {
    updateRecipe : (id : number, recipe : NewRecipe) => Promise<void>,
    categories : Category[],
    isLoggin : boolean,
    user : User|null
};

const RecipeUpdate = ({updateRecipe,categories,isLoggin,user}:RecipeUpdateProps) => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [recipe,setRecipe] = useState<Recipe|null>(null);
    const [loading,setLoading] = useState(true);
    const [loadError,setLoadError] = useState<string|null>(null);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        getRecipe(Number(id)).then((data)=>setRecipe(data))
        .catch((err:unknown)=>setLoadError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[id])

    const handleSubmit = async (newRecipe : NewRecipe) => {
        try {
            await updateRecipe(Number(id), newRecipe);
            navigate(`/recipes/${id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erreur inconnue");
        }
    }

    if (!isLoggin) return <Navigate to="/login" replace/>
    if (loading) return <CircularProgress/>
    if (loadError || recipe === null) return <Alert severity="error">Recette introuvable : {loadError}</Alert>
    if (user !== null && user.id !== recipe.authorId && user.role !== "admin") {
        return <Alert severity="warning">Seul l'auteur ou un admin peut modifier cette recette.</Alert>
    }

    return (
        <Stack spacing={2}>
            <Typography variant="h5" component="h2">Modifier : {recipe.title}</Typography>
            <RecipeForm onAdd={handleSubmit} categories={categories} initialRecipe={recipe}/>
            {error && <Alert severity="error">{error}</Alert>}
            <Button onClick={()=>navigate(-1)} variant="outlined">Annuler</Button>
        </Stack>
    )
};
export default RecipeUpdate;
