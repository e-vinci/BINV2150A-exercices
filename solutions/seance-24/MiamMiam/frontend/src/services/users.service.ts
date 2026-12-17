import type { Recipe } from "../models/recipe";

const API_URL = "/api";

export const getFavorites = async (token: string): Promise<Recipe[]> => {
    const response = await fetch(`${API_URL}/users/me/favorites`, {
        headers: { "Authorization": token }
    });
    if (response.status === 401) throw new Error("Vous devez être connecté.");
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
    const recipes = await response.json();
    return recipes as Recipe[];
};

export const addFavorite = async (recipeId: number, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/users/me/favorites/${recipeId}`, {
        method: "PUT",
        headers: { "Authorization": token }
    });
    if (response.status === 401) throw new Error("Vous devez être connecté.");
    if (response.status === 404) throw new Error("Recette pas trouvée.");
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
};

export const removeFavorite = async (recipeId: number, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/users/me/favorites/${recipeId}`, {
        method: "DELETE",
        headers: { "Authorization": token }
    });
    if (response.status === 401) throw new Error("Vous devez être connecté.");
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
};
