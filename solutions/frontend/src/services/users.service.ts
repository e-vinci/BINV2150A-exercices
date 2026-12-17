import type { Recipe } from "../models/recipe";

const API_URL = "/api";

export const getFavorites = async (token: string): Promise<Recipe[]> => {
  const response = await fetch(`${API_URL}/users/me/favorites`, {
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe[];
};

export const addFavorite = async (recipeId: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/users/me/favorites/${recipeId}`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 404) throw new Error("Recette introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  // 204 : pas de corps
};

export const removeFavorite = async (recipeId: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/users/me/favorites/${recipeId}`, {
    method: "DELETE",
    headers: { Authorization: token },
  });
  if (response.status === 401) throw new Error("Session expirée : reconnectez-vous");
  if (response.status === 404) throw new Error("Recette introuvable");
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};