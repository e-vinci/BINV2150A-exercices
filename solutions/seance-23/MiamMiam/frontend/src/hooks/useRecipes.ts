import { useEffect, useState } from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import { createRecipe, getRecipes, removeRecipe } from "../services/recipes.service";


export const useRecipes = ()=> {
    const [recipes,setRecipes] = useState<Recipe[]>([]);
    const [error,setError] = useState<string|null>(null);
    const [loading,setLoading] = useState(true);
    

    useEffect(()=>{
      getRecipes().then((data)=>setRecipes(data))
      .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
      .finally(()=>setLoading(false))
    },[])
    
  
   
    const addRecipe = async (newRecipe : NewRecipe ): Promise<number> => {
      const recipe = await createRecipe(newRecipe)
      setRecipes((prev)=> [...prev,recipe]);
      return recipe.id;
  }

   const deleteRecipe = async (id : number) => {
    await removeRecipe(id)
    setRecipes((prev)=> prev.filter((r)=> r.id!==id));
  }
  return {recipes,addRecipe,deleteRecipe,loading,error}
}