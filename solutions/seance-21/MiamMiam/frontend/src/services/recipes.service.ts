import type { NewRecipe, Recipe } from "../models/recipe";

const API_URL = "http://localhost:3001";

export const getRecipes = async (): Promise<Recipe[]> => {
    const response = await fetch (`${API_URL}/recipes`);
    if (!response.ok) {
        throw new Error (`Error HTTP ${response.status}`)
    }

    const recipes = await response.json();
    return recipes as Recipe[];
};

export const getRecipe = async (id : number): Promise<Recipe> => {
    const response =  await fetch (`${API_URL}/recipes/${id}`);
    if (!response.ok) {
        throw new Error (`Error HTTP ${response.status}`)
    }
    const recipe = await response.json();
    return recipe as Recipe;
};

export const createRecipe = async (newRecipe : NewRecipe): Promise<Recipe> =>{
    const reponse = await fetch (`${API_URL}/recipes`,{
        method : "POST",
        headers : { "Content-Type" : "application/json"},
        body : JSON.stringify(newRecipe)
    });
    if(!reponse.ok) throw new Error (`Error HTTP ${reponse.status}`);
    const recipe = await reponse.json();
    return recipe as Recipe;
}