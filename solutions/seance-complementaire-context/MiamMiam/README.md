<!-- SOLUTION Context - étapes 1 à 5 : README de la séance 24 réécrit pour l'exercice « MiamMiam avec un Context » -->
# MiamMiam avec un Context (séance complémentaire React Context)

Le frontend MiamMiam de la fin de la séance 24 (Vite, React, TypeScript, React Router et MUI), dans lequel les props de l'authentification sont remplacées par un **Context** : `AuthProvider` appelle `useAuth` une seule fois et chaque composant lit la session avec `useAuthContext`.
Point de départ : la solution de la séance 24, reprise telle quelle. Le backend du cours n'est pas livré.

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

Vérifications : `npx tsc -b`, `npm run lint` (aucun warning, règle `only-export-components` comprise) et `npm run build`.

## Comptes de démonstration

| Email | Mot de passe | Rôle |
|---|---|---|
| `admin@miammiam.be` | `admin` | admin |
| `alice@vinci.be` | `alice` | user |
| `bob@vinci.be` | `bob` | user |

## Vérification : tout fonctionne comme avant (étape 4)

1. **Connexion** avec Alice : l'en-tête affiche son prénom, « Ajouter une recette », « Mes favoris » et « Mes recettes ». Rechargez : elle reste connectée.
2. **Session invalide** : modifiez la valeur `token` dans le `localStorage` puis rechargez : vous êtes déconnecté.
3. **Pages protégées** : déconnecté, `/recipes/new`, `/recipes/1/edit`, `/favorites` et `/my-recipes` renvoient vers `/login`.
4. **Déconnexion** : l'en-tête revient à « Connexion » et « Inscription », les cœurs des cartes et le filtre « Favoris uniquement » disparaissent.
5. **Auteur ou admin** : « Modifier » et « Supprimer » apparaissent pour Alice sur ses recettes, pour l'admin sur toutes, jamais pour Bob sur celles d'Alice.
6. **Favoris par utilisateur** : Alice ajoute des favoris ; déconnectez-vous, connectez-vous avec Bob : il ne voit jamais ceux d'Alice.
7. **Inscription** : un nouveau compte est connecté dès sa création.

## Organisation du Context (étapes 1 et 2)

```
src/
├── contexts/
│   ├── AuthContext.ts       createContext et type AuthContextType (aucun composant)
│   └── AuthProvider.tsx     le fournisseur, seul appel de useAuth de l'application
├── hooks/
│   ├── useAuth.ts           logique de session (séance 23, inchangé)
│   └── useAuthContext.ts    lecture du contexte, erreur s'il n'y a pas de fournisseur
└── main.tsx                 <AuthProvider> autour de <App />, car App lit aussi le contexte
```

Trois fichiers séparés : un fichier `.tsx` qui exporterait aussi le contexte déclencherait la règle `only-export-components` (Fast Refresh).

## Qui lit le contexte (étape 3)

| Composant | Props supprimées | Lu dans le contexte |
|---|---|---|
| `App` | (appelait `useAuth`) | `token`, transmis à `useRecipes` et `useFavorites` comme avant |
| `Layout` | `user`, `isLoggedIn`, `onLogout` | `token`, `user`, `logout` |
| `LoginPage` | `onLogin` | `login` |
| `RegisterPage` | `onRegister` | `register` |
| `HomePage` | `isLoggedIn` | `token` (filtre « Favoris uniquement ») |
| `AddRecipePage`, `EditRecipePage`, `FavoritesPage` | `isLoggedIn` | `token` (redirection vers `/login`) |
| `RecipeDetailPage` | `user`, `isLoggedIn` | `token`, `user` |
| `MyRecipesPage` | `isLoggedIn`, `user` | `token`, `user` |
| `RecipeList` | `isLoggedIn` (seulement transmis) | rien |
| `RecipeCard` | `isLoggedIn` | `token` (bouton favori) |

Les favoris (`isFavorite`, `onToggleFavorite`, `favoriteCount`, `favoritesError`) restent des props : ils ne font pas partie de l'authentification, et `useFavorites(token)` reste appelé une seule fois dans `App`.

## Repères de la solution

Toute la solution se retrouve avec Ctrl+F sur `SOLUTION Context` :

- `SOLUTION Context - étape N : fichier ajouté` : première ligne des trois fichiers créés ;
- `SOLUTION Context - étape N` : chaque endroit modifié d'un fichier existant (import, props supprimées, lecture du contexte, `token` à la place de `isLoggedIn`).

Les repères de la solution de la séance 24 ont été retirés du point de départ, car ce code n'est plus la solution ; leurs explications restent en commentaires ordinaires. Un fichier sans repère `SOLUTION Context` est repris de la séance 24 sans autre changement.

| Étape | Fichiers |
|---|---|
| 1. Contexte, fournisseur, hook de lecture | `contexts/AuthContext.ts`, `contexts/AuthProvider.tsx`, `hooks/useAuthContext.ts` |
| 2. Fournisseur autour d'`App` | `main.tsx` |
| 3. Props d'authentification supprimées | `App.tsx`, `components/Layout.tsx`, `components/RecipeList.tsx`, `components/RecipeCard.tsx`, les pages `Home`, `Login`, `Register`, `AddRecipe`, `RecipeDetail`, `EditRecipe`, `Favorites`, `MyRecipes` |
| 4. Vérification | section « Vérification » ci-dessus |
| 5. Comparaison | section ci-dessous |

<!-- SOLUTION Context - étape 5 : comparaison des deux versions -->
## Comparaison des deux versions (étape 5)

- **Plus simples** : `App.tsx` (routes plus courtes, plus d'`isLoggedIn` à calculer ni d'`auth.` à distribuer), `RecipeList.tsx` (ne transmet plus une prop qu'il n'utilisait pas), `LoginPage.tsx` et `RegisterPage.tsx` (plus d'interface de props) ; les autres pages ne reçoivent plus que leurs vraies données.
- **Plus difficiles à comprendre** : on ne voit plus dans les routes d'`App` d'où viennent `token` et `user`. Il faut ouvrir chaque composant pour savoir qu'il lit le contexte, puis suivre `useAuthContext`, `AuthContext`, `AuthProvider` et enfin `useAuth` : quatre fichiers au lieu de deux (`App`, puis `useAuth`).
- `Layout`, `RecipeCard` et les pages ne fonctionnent plus que sous un `AuthProvider` : ils sont moins réutilisables, et un oubli du fournisseur n'apparaît qu'à l'exécution (l'erreur de `useAuthContext`), pas au typecheck.
- **Bilan honnête** : dans MiamMiam, la cascade ne fait que deux niveaux et seul `RecipeList` faisait du vrai *prop drilling*. Les props suffisaient ; le Context devient rentable dans une application plus grande, où la session est lue à de nombreux endroits éloignés.

## Choix

- **`token` à la place d'`isLoggedIn`** : comme dans la séance, les composants testent `token` ; `useAuth` reste inchangé et `AuthContextType` vaut `ReturnType<typeof useAuth>`, sans valeur dérivée ajoutée au contexte.
- **`RegisterPage`** lit aussi le contexte : `onRegister` est une prop d'authentification au même titre que `onLogin`.
- **`RecipeCard`** lit le contexte plutôt que `RecipeList` : c'est elle qui affiche le bouton favori, `RecipeList` ne faisait que transmettre.
- Pas de composant `UserMenu` ajouté : celui de la séance illustre le principe, et `Layout` joue déjà ce rôle dans MiamMiam.

## Fichiers sans commentaire possible

- `package.json`, `package-lock.json` et `.oxlintrc.json` : JSON, aucun commentaire possible. Repris tels quels de la séance 24 : aucune dépendance ajoutée, `createContext` et `useContext` font partie de React.
- `src/assets/miammiam.png` : image fournie (`code-fourni/seance-09`).
- Également repris sans changement : `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `.gitignore`, `public/favicon.svg` et `src/hooks/useAuth.ts`.
