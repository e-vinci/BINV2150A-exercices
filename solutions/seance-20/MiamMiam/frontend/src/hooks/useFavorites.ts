import { useEffect, useState } from "react";
import { loadFavorites, saveFavorites } from "../utils/storage";

export const useFavorites = () =>{
    const [favorites, setFavorites] = useState<number[]>(()=>loadFavorites());

      useEffect(()=>{
            saveFavorites(favorites);
        },[favorites])
    
       const isFavorite = (recipeId: number) => favorites.includes(recipeId);
      const toggleFavorite = (id: number) => {
      if (!favorites.includes(id)) {
        setFavorites([...favorites, id]);
      } else {
        setFavorites(favorites.filter((f) => f !== id));
      }
    }
    return {favorites,isFavorite,toggleFavorite}
}