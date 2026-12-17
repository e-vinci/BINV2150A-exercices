// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import type { Recipe } from "../models/recipe";
import type { User } from "../models/user";

/**
 * Même règle que le backend : seul l'auteur ou un administrateur peut modifier ou supprimer une recette.
 * Côté frontend, c'est un confort (masquer un bouton) ; la sécurité reste assurée par le backend (séance 23).
 */
export const canManageRecipe = (user: User | null, recipe: Recipe): boolean =>
  user !== null && (user.id === recipe.authorId || user.role === "admin");
