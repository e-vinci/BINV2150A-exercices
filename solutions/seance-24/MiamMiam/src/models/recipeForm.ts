// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)

/** Une ligne d'ingrédient du formulaire : la quantité reste une chaîne jusqu'à la soumission (séance 13) */
export interface IngredientInput {
  key: number; // identifiant local, pour la key React
  name: string;
  quantity: string;
  unit: string;
}

export type IngredientField = "name" | "quantity" | "unit";

/** Une étape du formulaire, avec son identifiant local (séance 13) */
export interface StepInput {
  key: number;
  text: string;
}

/** État du formulaire de recette : ce que l'utilisateur a tapé (séance 12) */
export interface RecipeFormData {
  title: string;
  description: string;
  imageUrl: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: number; // valeur du Rating, 0 si l'utilisateur l'a effacée
  categoryId: string; // "" tant qu'aucune catégorie n'est choisie
  ingredients: IngredientInput[];
  steps: StepInput[];
}

/** Message d'erreur de chaque champ validé, undefined si le champ est valide */
export type RecipeFormErrors = Record<
  "title" | "prepTime" | "cookTime" | "servings" | "difficulty" | "categoryId" | "ingredients" | "steps",
  string | undefined
>;
