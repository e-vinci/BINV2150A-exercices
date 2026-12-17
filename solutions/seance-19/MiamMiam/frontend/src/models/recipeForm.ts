export interface RecipeFormData {
  title: string;
  description: string;
  imageUrl: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: number;
  categoryId: string;
}

export interface IngredientInput {
  key: number;
  name: string;
  quantity: string;
  unit: string;
}

export type IngredientField = "name" | "quantity" | "unit";

export interface StepInput {
  key: number;
  text: string;
}

export interface RecipeDraft {
  form: RecipeFormData;
  ingredients: IngredientInput[];
  steps: StepInput[];
}