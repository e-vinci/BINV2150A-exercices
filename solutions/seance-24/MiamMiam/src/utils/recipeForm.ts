// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import type { NewRecipe, Recipe } from "../models/recipe";
import type { RecipeFormData, RecipeFormErrors } from "../models/recipeForm";

export const emptyRecipeForm: RecipeFormData = {
  title: "",
  description: "",
  imageUrl: "",
  prepTime: "",
  cookTime: "",
  servings: "",
  difficulty: 1,
  categoryId: "",
  ingredients: [],
  steps: [],
};

// Un champ numérique vide n'est pas 0 : Number("") vaudrait 0 et passerait la validation
const isNumberAtLeast = (value: string, min: number) => value.trim() !== "" && Number(value) >= min;

/** Erreurs déduites de l'état du formulaire, jamais stockées (séance 12) */
export const getRecipeFormErrors = (form: RecipeFormData): RecipeFormErrors => ({
  title: form.title.trim().length < 3 ? "Au moins 3 caractères" : undefined,
  prepTime: isNumberAtLeast(form.prepTime, 0) ? undefined : "Temps positif ou nul",
  cookTime: isNumberAtLeast(form.cookTime, 0) ? undefined : "Temps positif ou nul (0 si pas de cuisson)",
  servings: isNumberAtLeast(form.servings, 1) ? undefined : "Au moins 1 portion",
  difficulty: form.difficulty >= 1 ? undefined : "Choisissez une difficulté",
  categoryId: form.categoryId === "" ? "Choisissez une catégorie" : undefined,
  ingredients:
    form.ingredients.length > 0 &&
    form.ingredients.every((ingredient) => ingredient.name.trim() !== "" && Number(ingredient.quantity) > 0)
      ? undefined
      : "Au moins un ingrédient, chacun avec un nom et une quantité positive",
  steps:
    form.steps.length > 0 && form.steps.every((step) => step.text.trim() !== "")
      ? undefined
      : "Au moins une étape, aucune étape vide",
});

/** Conversion à la soumission : nombres, et ni key ni chaîne vide envoyées au backend (séances 12 et 13) */
export const toNewRecipe = (form: RecipeFormData): NewRecipe => ({
  title: form.title.trim(),
  description: form.description.trim(),
  imageUrl: form.imageUrl.trim() || undefined, // champ vide : pas d'image (JSON.stringify omet undefined)
  prepTime: Number(form.prepTime),
  cookTime: Number(form.cookTime),
  servings: Number(form.servings),
  difficulty: form.difficulty,
  categoryId: Number(form.categoryId),
  tags: [], // le formulaire ne gère pas les tags (séance 14)
  ingredients: form.ingredients.map(({ name, quantity, unit }) => ({
    name: name.trim(),
    quantity: Number(quantity),
    unit: unit.trim(),
  })),
  steps: form.steps.map((step) => step.text.trim()),
});

// SOLUTION S24 - étape 5 : formulaire pré-rempli avec une recette existante
// L'index sert d'identifiant local : le résultat est identique à chaque appel, donc les keys restent stables
// (les lignes ajoutées ensuite prennent Date.now(), qui ne peut pas valoir un petit index)
export const toRecipeFormData = (recipe: Recipe): RecipeFormData => ({
  title: recipe.title,
  description: recipe.description,
  imageUrl: recipe.imageUrl ?? "",
  prepTime: String(recipe.prepTime),
  cookTime: String(recipe.cookTime),
  servings: String(recipe.servings),
  difficulty: recipe.difficulty,
  categoryId: String(recipe.categoryId),
  ingredients: recipe.ingredients.map((ingredient, index) => ({
    key: index,
    name: ingredient.name,
    quantity: String(ingredient.quantity),
    unit: ingredient.unit,
  })),
  steps: recipe.steps.map((text, index) => ({ key: index, text })),
});
