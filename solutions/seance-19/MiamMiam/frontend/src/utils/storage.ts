import type { IngredientInput, RecipeDraft, RecipeFormData, StepInput } from "../models/recipeForm";

const FAVORITES_KEY = "miammiam.favorites";

// sessionStorage plutôt que localStorage : le brouillon concerne seulement cet onglet et n'a pas besoin de survivre à sa fermeture
const DRAFT_KEY = "miammiam.recipeDraft";

const isNumberArray = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every((item) => typeof item === "number");

export const loadFavorites = (): number[] => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return isNumberArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveFavorites = (favoriteIds: number[]) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
};

const isRecipeFormData = (value: unknown): value is RecipeFormData => {
  if (typeof value !== "object" || value === null) return false;
  const form = value as RecipeFormData;
  return (
    typeof form.title === "string" &&
    typeof form.description === "string" &&
    typeof form.imageUrl === "string" &&
    typeof form.prepTime === "string" &&
    typeof form.cookTime === "string" &&
    typeof form.servings === "string" &&
    typeof form.difficulty === "number" &&
    typeof form.categoryId === "string"
  );
};

const isIngredientInput = (value: unknown): value is IngredientInput => {
  if (typeof value !== "object" || value === null) return false;
  const ingredient = value as IngredientInput;
  return (
    typeof ingredient.key === "number" &&
    typeof ingredient.name === "string" &&
    typeof ingredient.quantity === "string" &&
    typeof ingredient.unit === "string"
  );
};

const isStepInput = (value: unknown): value is StepInput => {
  if (typeof value !== "object" || value === null) return false;
  const step = value as StepInput;
  return typeof step.key === "number" && typeof step.text === "string";
};

const isRecipeDraft = (value: unknown): value is RecipeDraft => {
  if (typeof value !== "object" || value === null) return false;
  const draft = value as RecipeDraft;
  return (
    isRecipeFormData(draft.form) &&
    Array.isArray(draft.ingredients) &&
    draft.ingredients.every(isIngredientInput) &&
    Array.isArray(draft.steps) &&
    draft.steps.every(isStepInput)
  );
};

export const loadDraft = (): RecipeDraft | null => {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    return isRecipeDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

export const saveDraft = (draft: RecipeDraft) => {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
};

export const removeDraft = () => {
  sessionStorage.removeItem(DRAFT_KEY);
};