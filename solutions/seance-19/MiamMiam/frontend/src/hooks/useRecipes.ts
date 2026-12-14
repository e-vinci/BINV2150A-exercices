import { useState } from "react";
import type { NewRecipe, Recipe } from "../models/recipe";
import { recipes as initialRecipes } from "../data/recipes";


export const useRecipes = ()=> {
    const [recipes,setRecipes] = useState<Recipe[]>(initialRecipes);
   
   
    const addRecipe = (newRecipe : NewRecipe ) => {
    const recipe: Recipe = {...newRecipe,id:Date.now(),authorId:1}
    setRecipes([...recipes,recipe]);
    return recipe.id;
  }

   const deleteRecipe = (id : number) => {
    setRecipes(recipes.filter((r)=> r.id!==id));
  }
  return {recipes,addRecipe,deleteRecipe}
}