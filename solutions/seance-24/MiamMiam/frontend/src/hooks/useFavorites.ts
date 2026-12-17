import { useEffect, useState } from "react";
import * as usersService from "../services/users.service";

export const useFavorites = (token : string|null) => {
    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

    useEffect(()=>{
        if (!token) return;
        usersService.getFavorites(token)
        .then((recipes)=>setFavoriteIds(recipes.map((r)=>r.id)))
        .catch(()=>setFavoriteIds([]));
    },[token])

    const favorites = token ? favoriteIds : [];

    const toggleFavorite = async (recipeId : number) => {
        if (!token) return;
        if (favoriteIds.includes(recipeId)) {
            await usersService.removeFavorite(recipeId, token);
            setFavoriteIds((prev)=>prev.filter((id)=>id !== recipeId));
        } else {
            await usersService.addFavorite(recipeId, token);
            setFavoriteIds((prev)=>[...prev, recipeId]);
        }
    }

    const isFavorite = (recipeId : number) => favorites.includes(recipeId);

    return {favorites, isFavorite, toggleFavorite}
}
