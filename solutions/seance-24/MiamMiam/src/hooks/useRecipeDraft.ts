// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useEffect, useState } from "react";
import type { RecipeFormData } from "../models/recipeForm";
import { emptyRecipeForm } from "../utils/recipeForm";
import { loadDraft, removeDraft, saveDraft } from "../utils/storage";

/** Brouillon du formulaire d'ajout, conservé dans le sessionStorage (séances 17 et 19) */
export const useRecipeDraft = () => {
  // Initialisation paresseuse : le stockage n'est lu qu'au premier rendu
  const [draft, setDraft] = useState<RecipeFormData>(() => loadDraft() ?? emptyRecipeForm);

  // Chaque modification du brouillon est enregistrée, quel que soit le champ modifié
  useEffect(() => {
    saveDraft(draft);
  }, [draft]);

  // removeDraft explicite : après un ajout, la page est quittée et l'effet ne s'exécutera plus
  const clearDraft = () => {
    removeDraft();
    setDraft(emptyRecipeForm);
  };

  return { draft, setDraft, clearDraft };
};
