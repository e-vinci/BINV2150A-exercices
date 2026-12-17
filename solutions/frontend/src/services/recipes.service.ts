import type {NewRecipe ,Recipe} from "../models/recipe"

const API_URL = "/api";

export interface RecipeFilters {
  search: string;
  categoryId: number | null;
  authorId?: number;
}

export const getRecipes = async (filters: RecipeFilters): Promise<Recipe[]> => {
  const params = new URLSearchParams();
  if (filters.search !== "") params.set("search", filters.search);
  if (filters.categoryId !== null) params.set("categoryId", String(filters.categoryId));
  if (filters.authorId !== undefined) params.set("authorId", String(filters.authorId));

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

export const createRecipe = async (newRecipe: NewRecipe,token : string): Promise<Recipe> => {
  const response = await fetch(`${API_URL}/recipes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization:token },
    body: JSON.stringify(newRecipe),
  });
  if(response.status === 400){ throw new Error ("La recette est invalide")};
  if(response.status === 401){ throw new Error ("Session expirée : reconnectez-vous")}
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe;
};

export const updateRecipe = async (id: number, recipe: NewRecipe, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/recipes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(recipe),
  });
  if (response.status === 400) throw new Error("La recette est invalide");
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 403) throw new Error("Vous n'êtes pas l'auteur de cette recette");
  if (response.status === 404) throw new Error("Recette introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  
};

export const deleteRecipe = async (id:number, token : string): Promise<void> =>{
  const response = await fetch (`${API_URL}/recipes/${id}`,{method : "DELETE",headers : { Authorization: token },});
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 403) throw new Error("Vous n'êtes pas l'auteur de cette recette");
  if (response.status === 404) throw new Error("Recette introuvable");
  if(!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
}
