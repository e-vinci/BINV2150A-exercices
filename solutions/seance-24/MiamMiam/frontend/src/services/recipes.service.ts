import type { NewRecipe, Recipe } from "../models/recipe";

const API_URL = "/api";

export const getRecipes = async (filters?: { search?: string; categoryId?: number; authorId?: number }): Promise<Recipe[]> => {
    const params = new URLSearchParams();
    if (filters?.search) params.set("search", filters.search);
    if (filters?.categoryId) params.set("categoryId", String(filters.categoryId));
    if (filters?.authorId) params.set("authorId", String(filters.authorId));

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

export const createRecipe = async (newRecipe : NewRecipe,token : string): Promise<Recipe> =>{
    const response = await fetch (`${API_URL}/recipes`,{
        method : "POST",
        headers : { "Content-Type" : "application/json", "Authorization": token},
        body : JSON.stringify(newRecipe)
    });
    if (response.status===400) throw new Error ("Recette invalide.");
    if(!response.ok) throw new Error (`Error HTTP ${response.status}`);
    const recipe = await response.json();
    return recipe as Recipe;
};

export const removeRecipe = async(id:number,token:string) =>{
    const response = await fetch(`${API_URL}/recipes/${id}`,{method: "DELETE", headers : {"Authorization":token}});
    if (response.status===403) throw new Error ("Pas l'auteur.");
    if (response.status===404) throw new Error ("Recette pas trouvé")
    if (!response.ok) throw new Error (`Error HTTP ${response.status}`);
}

export const updateRecipe = async (id: number, recipe: NewRecipe, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/recipes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": token },
        body: JSON.stringify(recipe)
    });
    if (response.status === 400) throw new Error("Recette invalide.");
    if (response.status === 403) throw new Error("Seul l'auteur ou un admin peut modifier cette recette.");
    if (response.status === 404) throw new Error("Recette pas trouvée.");
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
};
