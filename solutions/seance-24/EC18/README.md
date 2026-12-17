# EC18 : emprunts de livres (requêtes authentifiées)

Copie d'EC17, plus les routes protégées et les emprunts.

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

## Données de départ

- `data/users.json` (comptes du boilerplate) : `admin@vinci.be` / `admin` (admin, id 1), `alice@vinci.be` / `alice` (id 2), `bob@vinci.be` / `bob` (id 3)
- `data/books.json` : 8 livres ; « L'Étranger » (2) est emprunté par Alice, « Le Seigneur des anneaux » (5) par Bob, les autres sont disponibles

## Routes

| Requête | Accès | Réponses |
|---|---|---|
| `GET /books`, `GET /books/:id` | tous | `200`, `404` |
| `POST /books` | utilisateur connecté | `201` (livre sans emprunteur), `400`, `401` |
| `DELETE /books/:id` | administrateur | `204`, `401`, `403`, `404` |
| `PUT /books/:id/borrow` | utilisateur connecté | `204`, `401`, `404`, `409` si déjà emprunté |
| `PUT /books/:id/return` | emprunteur ou administrateur | `204`, `401`, `404`, `409` si le livre n'est pas emprunté, `403` sinon |
| `GET /users/me/loans` | utilisateur connecté | `200` + ses livres empruntés, `401` |

Les middlewares `AuthService.authorize` (401) et `AuthService.isAdmin` (403) viennent du boilerplate. Le champ `available` est remplacé par `borrowerId` (`borrower_id` dans le fichier JSON, `null` si le livre est disponible). Tout est testé, dans l'ordre, par `library-backend/http/books.http`, qui finit en remettant les emprunts de départ.

Choix : rendre un livre qui n'est pas emprunté répond `409` (comme un emprunt impossible), avant le contrôle `403`.

## Frontend

- `services/books.service.ts` : `createBook`, `deleteBook`, `borrowBook`, `returnBook` reçoivent le token, avec un message par statut (`400`, `401`, `403`, `404`, `409`) ; `services/users.service.ts` : `getLoans`
- `hooks/useBooks.ts` reçoit `auth.token` depuis `App` ; mise à jour pessimiste : l'état change après la réponse du serveur ; après un emprunt ou un retour (`204` sans corps), le livre est relu avec `getBook`, remplacé dans la liste et affiché sur sa page
- Page d'un livre : « Emprunter » s'il est disponible (utilisateur connecté), « Rendre » s'il est emprunté par l'utilisateur connecté, aucun sinon ; « Supprimer » seulement pour un administrateur ; les erreurs `403` et `409` affichent leur message
- Page « Mes emprunts » (`/loans`, `hooks/useLoans.ts`) : rechargée à chaque affichage, redirige vers `/login` sans connexion

## Vérifications

1. Alice : « Le Petit Prince » affiche « Emprunter » ; après le clic, « Emprunté par vous » et « Rendre » ; il apparaît dans « Mes emprunts » et la liste affiche « emprunté »
2. Bob, dans une fenêtre privée : le même livre n'a aucun bouton ; si Bob avait ouvert la page avant l'emprunt d'Alice, « Emprunter » affiche « Ce livre est déjà emprunté » (`409`)
3. Seul l'administrateur voit « Supprimer » ; déconnecté, aucun bouton et `/loans` mène à la connexion

## Repérer la solution

Chaque partie est marquée `SOLUTION EC18 - étape N` (Ctrl+F) ; les marques EC15 à EC17 viennent des copies précédentes.

- Backend, fichier ajouté : `src/controllers/users.controller.ts` ; modifiés : `src/models/book.model.ts`, `src/mappers/books.mapper.ts`, `src/services/books.service.ts`, `src/controllers/books.controller.ts`, `src/app.ts` (montage de `/users`), `http/books.http`
- Frontend, fichiers ajoutés : `src/services/users.service.ts`, `src/hooks/useLoans.ts`, `src/pages/LoansPage.tsx` ; modifiés : `src/models/book.ts`, `src/services/books.service.ts`, `src/hooks/useBooks.ts`, `src/hooks/useBook.ts`, `src/components/BookList.tsx`, `src/components/Layout.tsx`, `src/pages/BookDetailPage.tsx`, `src/App.tsx`
- Fichier sans commentaire possible (JSON) : `library-backend/data/books.json` (étape 2, `available` remplacé par `borrower_id`)
