import type { NewRecipe, Recipe } from "../models/recipe";

const API_URL = "/api";

export const getRecipes = async (filters?: { search?: string; categoryId?: number }): Promise<Recipe[]> => {
    const params = new URLSearchParams();
    if (filters?.search) params.set("search", filters.search);
    if (filters?.categoryId) params.set("categoryId", String(filters.categoryId));

    const query = params.toString();
    const url = query ? `${API_URL}/recipes?${query}` : `${API_URL}/recipes`;
    
    const response = await fetch(url);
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
};

export const removeRecipe = async(id:number) =>{
    const response = await fetch(`${API_URL}/recipes/${id}`,{method: "DELETE"});
    if (!response.ok) throw new Error (`Error HTTP ${response.status}`);
}