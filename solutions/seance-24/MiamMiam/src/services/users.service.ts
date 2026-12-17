// SOLUTION S24 - étape 6 : fichier ajouté (favoris de l'utilisateur connecté, sur le serveur)
import type { Recipe } from "../models/recipe";
import { API_URL, checkResponse, type ErrorMessages } from "./api";

const FAVORITE_ERRORS: ErrorMessages = {
  401: "Vous devez être connecté",
  404: "Recette introuvable", // PUT d'une recette supprimée entre-temps
};

/** Les recettes favorites de l'utilisateur à qui appartient le token */
export const getFavorites = async (token: string): Promise<Recipe[]> => {
  const response = await fetch(`${API_URL}/users/me/favorites`, {
    headers: { Authorization: token },
  });
  checkResponse(response, FAVORITE_ERRORS);
  const data = await response.json();
  return data as Recipe[];
};

export const addFavorite = async (recipeId: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/users/me/favorites/${recipeId}`, {
    method: "PUT",
    headers: { Authorization: token },
  });
  checkResponse(response, FAVORITE_ERRORS);
  // 204 : pas de corps
};

export const removeFavorite = async (recipeId: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/users/me/favorites/${recipeId}`, {
    method: "DELETE",
    headers: { Authorization: token },
  });
  checkResponse(response, FAVORITE_ERRORS);
  // 204 : pas de corps
};
