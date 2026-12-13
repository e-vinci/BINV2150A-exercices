import type { IngredientInput, RecipeFormData, StepInput } from "../components/RecipeForm";

const isNumberArray = (value : unknown): value is number[] => {
    return Array.isArray(value) && value.every((item)=> typeof item==="number");
};

export const loadFavorites = () => {
    const stored = localStorage.getItem("miammiam.favorites")
    try {
        const parsed = stored ? JSON.parse(stored) : [];
        return isNumberArray(parsed) ? parsed : []
    } catch {
        return [];
    }
};

export const saveFavorites = (ids : number[])=> {
    localStorage.setItem("miammiam.favorites",JSON.stringify(ids))
};


export interface RecipeDraft {
    form : RecipeFormData,
    ingredient : IngredientInput[],
    steps : StepInput[]
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isIngredientInput = (value : unknown): value is IngredientInput => 
    isObject(value) && typeof value.key ==="number" && typeof value.name === "string" &&
  typeof value.quantity === "string" && typeof value.unit === "string";

  const isStepInput = (value: unknown): value is StepInput =>
  isObject(value) && typeof value.key === "number" && typeof value.text === "string"

  const isRecipeFormData = (value: unknown): value is RecipeFormData =>
  isObject(value) &&
  typeof value.title === "string" && typeof value.description === "string" &&
  typeof value.imageURL === "string" && typeof value.prepTime === "string" &&
  typeof value.cookTime === "string" && typeof value.servings === "string" &&
  typeof value.difficulty === "number" && typeof value.categoryId === "string";

  const isRecipeDraft = (value: unknown): value is RecipeDraft =>
  isObject(value) &&
  isRecipeFormData(value.form) &&
  Array.isArray(value.ingredient) && value.ingredient.every(isIngredientInput) &&
  Array.isArray(value.steps) && value.steps.every(isStepInput);


// sessionStorage plutôt que localStorage : le brouillon ne concerne que la saisie
// en cours dans cet onglet. Il doit survivre à un rechargement accidentel, mais pas
// à la fermeture de l'onglet, et deux onglets ne doivent pas écraser le brouillon l'un de l'autre.
const DRAFT_KEY = "miammiam.recipeDraft";

  export const loadDraft = (): RecipeDraft | null => {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    return isRecipeDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

export const saveDraft = (recipe : RecipeDraft) => {
    sessionStorage.setItem(DRAFT_KEY,JSON.stringify(recipe));
}

export const clearDraft = () => {
    sessionStorage.removeItem(DRAFT_KEY);
}