
/** Un ingrédient : « 250 g farine » */
export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

/** Reprend exactement le RecipeDTO renvoyé par le backend (séance 10) */
export interface Recipe {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  difficulty: number; // 1 à 5
  categoryId: number;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  authorId: number;
}

/** Corps de POST et PUT /recipes : l'id et l'auteur sont attribués par le backend (séance 14) */
export type NewRecipe = Omit<Recipe, "id" | "authorId">;

// Filtres de GET /recipes, envoyés en paramètres de requête (?authorId=2)
export interface RecipeFilters {
  authorId?: number;
}
