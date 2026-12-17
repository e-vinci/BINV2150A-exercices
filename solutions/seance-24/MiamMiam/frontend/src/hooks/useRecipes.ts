import { useEffect, useState } from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import * as recipesService from "../services/recipes.service";


export const useRecipes = (token :string|null)=> {
    const [recipes,setRecipes] = useState<Recipe[]>([]);
    const [error,setError] = useState<string|null>(null);
    const [loading,setLoading] = useState(true);
  
    useEffect(()=>{
      recipesService.getRecipes().then((data)=>setRecipes(data))
      .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
      .finally(()=>setLoading(false))
    },[])
    
  
   
    const addRecipe = async (newRecipe : NewRecipe ): Promise<Recipe> => {
      if (!token) throw new Error("Vous devez être connecté");
      const recipe = await recipesService.createRecipe(newRecipe,token)
      setRecipes((prev)=> [...prev,recipe]);
      return recipe;
  }

   const deleteRecipe = async (id : number) => {
    if (!token) throw new Error("Vous devez être connecté");
    await recipesService.removeRecipe(id,token)
    setRecipes((prev)=> prev.filter((r)=> r.id!==id));
  }
  
  const updateRecipe = async (id: number, recipe: NewRecipe): Promise<void> => {
    if (!token) throw new Error("Vous devez être connecté");
    await recipesService.updateRecipe(id, recipe, token);
    setRecipes((prev) => prev.map((r) => r.id === id ? { ...recipe, id: id, authorId: r.authorId } : r));
  }
  return {recipes,addRecipe,deleteRecipe,updateRecipe,loading,error}
}
