import { Alert, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import RecipeList from "../components/RecipeList";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";
import { getFavorites } from "../services/users.service";

export interface FavoritesPageProps {
    token : string|null,
    isFavorite : (id : number) => boolean,
    toggleFavorite : (id : number) => void,
    categories : Category[]
};

const FavoritesPage = ({token,isFavorite,toggleFavorite,categories}:FavoritesPageProps) => {
    const [recipes,setRecipes] = useState<Recipe[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        if (!token) return;
        getFavorites(token).then((data)=>setRecipes(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[token])

    if (!token) return <Navigate to="/login" replace/>
    if (loading) return <CircularProgress/>
    if (error) return <Alert severity="error">Impossible de charger les favoris : {error}</Alert>

    const shown = recipes.filter((r)=>isFavorite(r.id));

    return (
        <Stack spacing={2}>
            <Typography variant="h5" component="h2">Mes favoris</Typography>
            {shown.length === 0 && <Typography>Aucun favori pour l'instant.</Typography>}
            <RecipeList recipes={shown} isFavorite={isFavorite} toggleFavorite={toggleFavorite} categories={categories}/>
        </Stack>
    )
};
export default FavoritesPage;
