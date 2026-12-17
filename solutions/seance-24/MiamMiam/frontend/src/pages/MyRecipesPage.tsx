import { Alert, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";
import type { User } from "../models/user";
import { getRecipes } from "../services/recipes.service";

export interface MyRecipesPageProps {
    isLoggin : boolean,
    user : User|null,
    isFavorite : (id : number) => boolean,
    toggleFavorite : (id : number) => void,
    categories : Category[]
};

const MyRecipesPage = ({isLoggin,user,isFavorite,toggleFavorite,categories}:MyRecipesPageProps) => {
    const [recipes,setRecipes] = useState<Recipe[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        if (!user) return;
        getRecipes({authorId : user.id}).then((data)=>setRecipes(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[user])

    if (!isLoggin) return <Navigate to="/login" replace/>
    if (loading) return <CircularProgress/>
    if (error) return <Alert severity="error">Impossible de charger vos recettes : {error}</Alert>

    return (
        <Stack spacing={2}>
            <Typography variant="h5" component="h2">Mes recettes</Typography>
            {recipes.length === 0 && <Typography>Vous n'avez encore publié aucune recette.</Typography>}
            <RecipeList recipes={recipes} isFavorite={isFavorite} toggleFavorite={toggleFavorite} categories={categories}/>
        </Stack>
    )
};
export default MyRecipesPage;
