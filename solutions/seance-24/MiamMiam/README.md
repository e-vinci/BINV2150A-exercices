<!-- SOLUTION S24 - README du boilerplate réécrit pour la solution -->
# MiamMiam : frontend complet (exercice filé S24)

Le frontend MiamMiam tel qu'il est à la fin de la séance 24 : Vite, React, TypeScript, React Router et MUI.
Il part de `code-fourni/frontend-boilerplate` et cumule les exercices filés des séances 07 à 24.
Aucune donnée locale : recettes, catégories, utilisateurs et favoris viennent du backend MiamMiam du cours.

## Lancement

1. Le backend du cours, sur le port 3000 :

   ```bash
   cd MiamMiam-backend      # le backend complet fourni par le cours
   npm install
   npm run demo:reset       # données de démonstration
   npm run dev              # http://localhost:3000
   ```

2. Ce frontend :

   ```bash
   npm install
   npm run dev              # http://localhost:5173
   ```

   Le proxy de Vite (`vite.config.ts`, séance 22) transmet `/api/...` au backend en retirant le préfixe.

Vérifications : `npm run lint` (aucun warning) et `npm run build`.

## Comptes de démonstration

| Email | Mot de passe | Rôle |
|---|---|---|
| `admin@miammiam.be` | `admin` | admin |
| `alice@vinci.be` | `alice` | user |
| `bob@vinci.be` | `bob` | user |

## Parcours de test

1. **Accueil** : la liste vient de `GET /recipes`. La recherche porte sur le titre et la description, la liste suit après 300 ms (« Recherche… » entre-temps). Les filtres par catégorie sont dans l'URL : rechargez la page, ils restent.
2. **Détail** : `/recipes/1` (portions ajustables, étapes masquables, minuteur de cuisson, titre de l'onglet). `/recipes/999` et `/recipes/abc` affichent « Recette introuvable ».
3. **Connexion** avec Alice : l'en-tête affiche son prénom, « Ajouter une recette », « Mes favoris » et « Mes recettes ». Rechargez : elle reste connectée.
4. **Ajout** (étape 3) : envoyez le formulaire vide pour voir les erreurs. Remplissez-le à moitié puis rechargez : le brouillon est conservé. Après la création, vous arrivez sur la page de la recette (id attribué par le backend).
5. **Modification** (étape 5) : « Modifier » sur une recette d'Alice ; le formulaire est pré-rempli et l'enregistrement envoie `PUT /recipes/:id`. Connecté avec Bob, les boutons « Modifier » et « Supprimer » d'une recette d'Alice n'apparaissent pas. En tapant l'URL `/recipes/1/edit`, l'enregistrement est refusé : « Vous n'êtes pas l'auteur de cette recette » (403).
6. **Suppression** (étape 4) : « Supprimer », puis retour à la liste ; « Précédent » ne rouvre pas la recette supprimée.
7. **Favoris** (étapes 6 et 7) : avec Alice, ajoutez des favoris (cœur sur les cartes ou le détail) et ouvrez « Mes favoris ». Déconnectez-vous, connectez-vous avec Bob : il voit ses propres favoris (aucun au départ), jamais ceux d'Alice.
8. **Mes recettes** (étape 8) : `GET /recipes?authorId=...` ; Bob y voit ses recettes.
9. **Pages protégées** : déconnecté, `/recipes/new`, `/recipes/1/edit`, `/favorites` et `/my-recipes` renvoient vers `/login`.
10. **Session invalide** : modifiez la valeur `token` dans le `localStorage` puis rechargez : vous êtes déconnecté.

## Architecture (MVVM, séances 19 et 24)

```
src/
├── models/      recipe, category, user, recipeForm (types)
├── services/    api (URL et messages d'erreur), auth, recipes, users, categories : fetch vers /api
├── utils/       storage (brouillon), recipeForm (validation, conversions), permissions, errors
├── hooks/       useAuth, useRecipes, useRecipe, useCategories, useFavorites, useAuthorRecipes,
│                useRecipeDraft, useRecipeFilters, useDebouncedValue
├── components/  Layout, RecipeList, RecipeCard, RecipeDetail, RecipeForm, SearchBar,
│                CategoryFilter, FavoriteButton, CookingTimer
├── pages/       Home, RecipeDetail, AddRecipe, EditRecipe, Favorites, MyRecipes, Login, Register, NotFound
└── App.tsx      appelle chaque hook une fois, transmet le token de useAuth, déclare les routes
```

Les pages et composants n'appellent ni les services ni le stockage : ils passent par les hooks.

## Repères de la solution

Toute la solution se retrouve avec Ctrl+F sur `SOLUTION S24` :

- `SOLUTION S24 - étape N` : une étape de l'exercice filé S24 ;
- `SOLUTION S24 - étape N : fichier ajouté` : fichier créé par une étape de la S24 ;
- `SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)` : fichier créé avant la S24 ;
- `SOLUTION S24 - état des séances 07 à 23 (séance X)` : endroit du boilerplate modifié par une séance précédente.

| Étape S24 | Fichiers principaux |
|---|---|
| 1. Token dans les services, un message par statut | `services/recipes.service.ts`, `services/api.ts` |
| 2. `useRecipes(token)` | `hooks/useRecipes.ts`, `App.tsx` |
| 3. Ajout avec `POST`, navigation, erreur | `pages/AddRecipePage.tsx` |
| 4. Suppression avec `DELETE`, retour, erreur | `pages/RecipeDetailPage.tsx` |
| 5. Page `/recipes/:id/edit` avec `PUT` | `pages/EditRecipePage.tsx`, `components/RecipeForm.tsx`, `utils/recipeForm.ts` |
| 6. Favoris sur le serveur, page « Mes favoris » | `services/users.service.ts`, `hooks/useFavorites.ts`, `pages/FavoritesPage.tsx` |
| 7. Favoris propres à chaque utilisateur | `hooks/useFavorites.ts` (rechargement et nettoyage à chaque token) |
| 8. Page « Mes recettes » | `hooks/useAuthorRecipes.ts`, `pages/MyRecipesPage.tsx` |

## Fichiers sans commentaire possible

- `src/assets/miammiam.png` : image fournie (`code-fourni/seance-09`), affichée sur la page d'accueil.
- Repris tels quels du boilerplate : `package.json`, `package-lock.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `.oxlintrc.json`, `.gitignore`, `public/favicon.svg`.
- Également inchangés : `vite.config.ts` (proxy `/api` déjà configuré), `src/main.tsx`, `src/hooks/useAuth.ts`, `src/services/auth.service.ts`, `src/models/user.ts`.

## Choix

- **Favoris** : `useFavorites` garde les ids chargés par `GET /users/me/favorites`. Le nettoyage de son effet oublie les favoris à la déconnexion, si bien que ceux d'Alice ne s'affichent jamais chez Bob, même un instant. Une erreur de favori (404, 401) s'affiche sous l'en-tête.
- **Mise à jour pessimiste** : l'état local ne change qu'après la réponse du serveur (séance 24).
- **Recherche et filtres** côté client, dans l'URL (option de la séance 16). `getRecipes` accepte un objet de filtres, utilisé par « Mes recettes ».
- **Modification** : la page vérifie seulement la connexion ; l'auteur ou l'admin est vérifié par le backend (403), le bouton « Modifier » étant déjà masqué aux autres. Les tags, que le formulaire ne gère pas, sont renvoyés tels quels pour que `PUT` ne les efface pas.
- **Brouillon** dans le `sessionStorage` : il ne concerne que l'onglet où il est rédigé.
- **Options des séances précédentes réalisées** : grille responsive (S09), étapes masquables (S11), étapes déplaçables (S13), filtre « Favoris uniquement » (S14), filtres dans l'URL (S16), minuteur de cuisson (S18), `useDebouncedValue` (S19).
