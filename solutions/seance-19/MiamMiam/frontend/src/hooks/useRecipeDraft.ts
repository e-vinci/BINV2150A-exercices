import { useEffect, useState } from "react";
import type { IngredientInput, RecipeFormData, StepInput } from "../models/recipeForm";
import { loadDraft, removeDraft, saveDraft } from "../utils/storage";

const initialForm: RecipeFormData = {
  title: "",
  description: "",
  imageUrl: "",
  prepTime: "",
  cookTime: "",
  servings: "",
  difficulty: 1,
  categoryId: "",
};

export const useRecipeDraft = () => {
  const [form, setForm] = useState<RecipeFormData>(() => loadDraft()?.form ?? initialForm);
  const [ingredients, setIngredients] = useState<IngredientInput[]>(() => loadDraft()?.ingredients ?? []);
  const [steps, setSteps] = useState<StepInput[]>(() => loadDraft()?.steps ?? []);

  useEffect(() => {
    saveDraft({ form, ingredients, steps });
  }, [form, ingredients, steps]);

  const clearDraft = () => {
    removeDraft();
    setForm(initialForm);
    setIngredients([]);
    setSteps([]);
  };

  return { form, setForm, ingredients, setIngredients, steps, setSteps, clearDraft };
};