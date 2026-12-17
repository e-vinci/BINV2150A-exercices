// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useEffect, useState } from "react";
import * as usersService from "../services/users.service";
import { getErrorMessage } from "../utils/errors";

// SOLUTION S24 - étape 6 : les favoris ne sont plus dans le localStorage mais sur le serveur,
// propres à chaque utilisateur ; seul ce hook a changé, les composants restent identiques (séance 19)
export const useFavorites = (token: string | null) => {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  // SOLUTION S24 - étapes 6 et 7 : favoris rechargés à chaque connexion, ceux de l'utilisateur connecté
  useEffect(() => {
    if (!token) return; // personne n'est connecté : aucun favori à charger
    let ignore = false;
    usersService
      .getFavorites(token)
      .then((recipes) => {
        if (!ignore) setFavoriteIds(recipes.map((recipe) => recipe.id));
      })
      .catch((err: unknown) => {
        if (!ignore) setError(getErrorMessage(err));
      });
    // Nettoyage à la déconnexion ou au changement d'utilisateur : on ignore la réponse en attente
    // et on oublie les favoris du précédent, qui ne s'affichent donc jamais chez le suivant (étape 7)
    return () => {
      ignore = true;
      setFavoriteIds([]);
      setError(null);
    };
  }, [token]);

  // SOLUTION S24 - étape 6 : PUT ou DELETE /users/me/favorites/:recipeId, puis mise à jour de l'état
  const toggleFavorite = async (recipeId: number) => {
    if (!token) return; // le bouton favori n'est affiché qu'à un utilisateur connecté
    try {
      if (favoriteIds.includes(recipeId)) {
        await usersService.removeFavorite(recipeId, token);
        setFavoriteIds((prev) => prev.filter((id) => id !== recipeId));
      } else {
        await usersService.addFavorite(recipeId, token);
        setFavoriteIds((prev) => [...prev, recipeId]);
      }
      setError(null);
    } catch (err) {
      setError(getErrorMessage(err)); // affiché par Layout, quelle que soit la page du bouton
    }
  };

  const isFavorite = (recipeId: number) => favoriteIds.includes(recipeId);

  return { favoriteIds, isFavorite, toggleFavorite, error };
};
