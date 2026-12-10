import type {NewRecipe ,Recipe} from "../models/recipe"

const API_URL = "/api";

export interface RecipeFilters {
  search: string;
  categoryId: number | null;
}

export const getRecipes = async (filters: RecipeFilters): Promise<Recipe[]> => {
  const params = new URLSearchParams();
  if (filters.search !== "") params.set("search", filters.search);
  if (filters.categoryId !== null) params.set("categoryId", String(filters.categoryId));

  const query = params.toString();
  const url = query === "" ? `${API_URL}/recipes` : `${API_URL}/recipes?${query}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe[];
};

export const getRecipe = async (id : number) : Promise<Recipe> =>{
    const response = await fetch(`${API_URL}/recipes/${id}`);
    if(!response.ok) throw new Error (`Erreur HTTP ${response.status}`)
    const data = await response.json();
    return data as Recipe;
}

export const createRecipe = async (newRecipe: NewRecipe): Promise<Recipe> => {
  const response = await fetch(`${API_URL}/recipes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newRecipe),
  });
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe;
};

export const deleteRecipe = async (id:number): Promise<void> =>{
  const response = await fetch (`${API_URL}/recipes/${id}`,{method : "DELETE"});
  if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
}
