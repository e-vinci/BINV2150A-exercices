// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import type { NewRecipe, Recipe, RecipeFilters } from "../models/recipe";
import { API_URL, checkResponse, type ErrorMessages } from "./api";

// Un id non numérique (/recipes/abc) donne 400, un id inconnu 404 : dans les deux cas, pas de recette
const NOT_FOUND: ErrorMessages = {
  400: "Recette introuvable",
  404: "Recette introuvable",
};

// SOLUTION S24 - étape 1 : un message par statut d'erreur attendu des routes protégées
const WRITE_ERRORS: ErrorMessages = {
  400: "La recette est invalide",
  401: "Vous devez être connecté",
  403: "Vous n'êtes pas l'auteur de cette recette",
  404: "Recette introuvable",
};

export const getRecipes = async (filters: RecipeFilters = {}): Promise<Recipe[]> => {
  // SOLUTION S24 - étape 8 : chaque filtre devient un paramètre de requête, { authorId: 2 } → ?authorId=2
  const params = new URLSearchParams(Object.entries(filters).map(([name, value]) => [name, String(value)]));
  const response = await fetch(`${API_URL}/recipes?${params}`);
  checkResponse(response);
  const data = await response.json();
  return data as Recipe[];
};

export const getRecipe = async (id: number): Promise<Recipe> => {
  const response = await fetch(`${API_URL}/recipes/${id}`);
  checkResponse(response, NOT_FOUND);
  const data = await response.json();
  return data as Recipe;
};

// SOLUTION S24 - étape 1 : le token est envoyé tel quel dans l'en-tête Authorization
export const createRecipe = async (recipe: NewRecipe, token: string): Promise<Recipe> => {
  const response = await fetch(`${API_URL}/recipes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(recipe),
  });
  checkResponse(response, WRITE_ERRORS);
  const data = await response.json();
  return data as Recipe; // 201 : la recette créée, avec l'id et l'auteur attribués par le backend
};

// SOLUTION S24 - étape 1 : PUT /recipes/:id remplace la recette (auteur ou admin)
export const updateRecipe = async (id: number, recipe: NewRecipe, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/recipes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(recipe),
  });
  checkResponse(response, WRITE_ERRORS);
  // 204 : pas de corps, rien à lire (response.json() lèverait une erreur)
};

// SOLUTION S24 - étape 1 : DELETE /recipes/:id (auteur ou admin)
export const deleteRecipe = async (id: number, token: string): Promise<void> => {
  const response = await fetch(`${API_URL}/recipes/${id}`, {
    method: "DELETE",
    headers: { Authorization: token },
  });
  checkResponse(response, WRITE_ERRORS);
  // 204 : pas de corps
};
