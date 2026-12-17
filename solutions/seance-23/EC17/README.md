# EC17 : comptes utilisateurs de la bibliothèque (session)

Copie d'EC16, plus la connexion côté frontend.

## Installation et lancement

```bash
cd library-backend
npm install
npm run dev        # http://localhost:3000
```

```bash
cd library-front
npm install
npm run dev        # http://localhost:5173
```

Contrôles : `npm run typecheck` dans `library-backend` ; `npm run lint` (aucun warning) et `npm run build` dans `library-front`.

## Comptes de test (`library-backend/data/users.json`, ceux du boilerplate)

| Email | Mot de passe | Rôle |
|---|---|---|
| `admin@vinci.be` | `admin` | admin |
| `alice@vinci.be` | `alice` | user |
| `bob@vinci.be` | `bob` | user |

## Backend (étape 1)

Les routes `POST /auth/register` et `POST /auth/login` (`201`/`200 { token }`) et `GET /auth/me` sont déjà dans le boilerplate (`auth.controller.ts`, `AuthService`, `UsersService`) : rien à écrire, seulement à tester avec `library-backend/http/auth.http` (inscription `201`, email déjà utilisé `409`, corps invalide `400`, connexion `200`, mauvais mot de passe `401`, `GET /auth/me` avec token `200`, sans token `401`). Avec le proxy, le frontend les appelle sous `/api/auth/...`.

## Frontend

- `models/user.ts`, `services/auth.service.ts` : `login` (`400`, `401`), `register` (`400`, `409`), `getMe` (`401`), un message par statut
- `hooks/useAuth.ts` : `token`, `user`, `login`, `register`, `logout` ; appelé une seule fois dans `App`
- Le token est conservé dans le `localStorage` (clé `library.token`) ; l'utilisateur est chargé par un effet qui dépend du token ; un token refusé par `GET /auth/me` déconnecte
- Pages `/login` et `/register` : après succès, retour à la liste des livres
- En-tête : prénom et « Déconnexion », ou « Connexion » et « Inscription » ; « Ajouter un livre » seulement si un utilisateur est connecté
- `/books/new` redirige vers `/login` si personne n'est connecté (`<Navigate replace />`)

## Vérifications

1. Connexion avec `alice@vinci.be` / `alice` : retour à la liste, « Alice » dans l'en-tête, lien « Ajouter un livre » visible
2. Mauvais mot de passe : « Email ou mot de passe incorrect » ; inscription avec `alice@vinci.be` : « Cet email est déjà utilisé »
3. Rechargement de la page : toujours connecté ; token modifié dans le `localStorage` (onglet Application) puis rechargement : déconnecté
4. Déconnecté, `/books/new` affiche la page de connexion

## Repérer la solution

Chaque partie est marquée `SOLUTION EC17 - étape N` (Ctrl+F) ; les marques EC15 et EC16 viennent des copies précédentes.

- Fichiers ajoutés : `src/models/user.ts`, `src/services/auth.service.ts`, `src/hooks/useAuth.ts`, `src/pages/LoginPage.tsx`, `src/pages/RegisterPage.tsx` (repris du boilerplate frontend de l'examen, avec les messages d'erreur complétés et la clé `library.token`)
- Fichiers modifiés : `src/App.tsx`, `src/components/Layout.tsx`, `src/pages/AddBookPage.tsx` ; backend : seulement un commentaire dans `src/app.ts` et `http/auth.http`
- Aucun nouveau fichier JSON
