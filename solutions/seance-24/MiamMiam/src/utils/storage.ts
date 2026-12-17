// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import type { IngredientInput, RecipeFormData, StepInput } from "../models/recipeForm";

// SOLUTION S24 - étape 6 : loadFavorites et saveFavorites (séance 17) sont supprimés,
// les favoris sont maintenant enregistrés par le backend (services/users.service.ts)

// sessionStorage plutôt que localStorage : un brouillon ne concerne que l'onglet où il est rédigé,
// et il n'a plus de raison d'exister quand l'onglet est fermé (séance 17)
const DRAFT_KEY = "miammiam.recipeDraft";

// Une valeur lue dans le stockage peut être n'importe quoi : on vérifie le type de chaque champ (séance 17)
const hasFields = (value: unknown, fields: Record<string, "string" | "number">): value is Record<string, unknown> =>
  typeof value === "object" &&
  value !== null &&
  Object.entries(fields).every(([name, type]) => typeof (value as Record<string, unknown>)[name] === type);

const isIngredientInput = (value: unknown): value is IngredientInput =>
  hasFields(value, { key: "number", name: "string", quantity: "string", unit: "string" });

const isStepInput = (value: unknown): value is StepInput => hasFields(value, { key: "number", text: "string" });

const isRecipeFormData = (value: unknown): value is RecipeFormData =>
  hasFields(value, {
    title: "string",
    description: "string",
    imageUrl: "string",
    prepTime: "string",
    cookTime: "string",
    servings: "string",
    difficulty: "number",
    categoryId: "string",
  }) &&
  Array.isArray(value.ingredients) &&
  value.ingredients.every(isIngredientInput) &&
  Array.isArray(value.steps) &&
  value.steps.every(isStepInput);

/** Le brouillon enregistré, ou null s'il n'y en a pas ou s'il est invalide */
export const loadDraft = (): RecipeFormData | null => {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    return isRecipeFormData(parsed) ? parsed : null;
  } catch {
    return null; // JSON invalide
  }
};

export const saveDraft = (form: RecipeFormData) => {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form));
};

export const removeDraft = () => {
  sessionStorage.removeItem(DRAFT_KEY);
};
