# EC15 : bibliothèque de prêt de livres (fetch)

Deux projets :

- `library-api` : API de démonstration JSON Server (port 3001), sur le modèle de `miammiam-api`
- `library-front` : Vite + React + TypeScript + React Router (port 5173)

## Installation et lancement

Dans deux terminaux :

```bash
cd library-api
npm install
npm start          # http://localhost:3001/books
```

```bash
cd library-front
npm install
npm run dev        # http://localhost:5173
```

Contrôles : `npm run lint` (aucun warning) et `npm run build` dans `library-front`.

## Vérifications

1. `/` affiche les 8 livres de `db.json`, chacun « disponible » ou « emprunté » ; « Chargement des livres… » pendant la requête (*throttling* de l'onglet Réseau)
2. API arrêtée : `/` affiche « Impossible de charger les livres : Failed to fetch »
3. `/books/1` affiche le livre chargé avec `getBook` ; `/books/999` affiche « Livre introuvable »
4. `/books/new` : le formulaire envoie un `POST /books`, puis la page du livre créé s'affiche ; le livre apparaît dans `db.json` avec `"available": true` et l'id attribué par JSON Server
5. « Supprimer » sur la page d'un livre envoie `DELETE /books/:id`, puis la liste s'affiche sans ce livre ; il a disparu de `db.json`

## Repérer la solution

Chaque partie est marquée `SOLUTION EC15 - étape N` (Ctrl+F). Fichiers sans commentaire possible (JSON) :

| Fichier | Étape | Contenu |
|---|---|---|
| `library-api/package.json` | 2 | `npm init -y`, `json-server@0.17.4` en dépendance de développement, script `start` |
| `library-api/package-lock.json` | 2 | généré par `npm install` |
| `library-api/db.json` | 2 | 8 livres `{ id, title, author, year, available }` |
| `library-front/package.json` | 1 | dépendances du boilerplate frontend de l'examen, sans MUI (non utilisé) |
| `library-front/package-lock.json` | 1 | généré par `npm install` (Vite 8.4.4 : correctif de sécurité de la 8.3.6, dans la plage `^8.3.6`) |
| `library-front/.oxlintrc.json` | 1 | repris tel quel du boilerplate frontend |

## Architecture (MVVM, séance 19)

- `models/book.ts` : types `Book` et `NewBook`
- `services/books.service.ts` : `getBooks`, `getBook`, `createBook`, `deleteBook`, qui vérifient `response.ok`
- `hooks/useBooks.ts` : la liste et les actions `addBook`, `deleteBook`, appelé une seule fois dans `App` ; l'état change après la réponse de l'API
- `hooks/useBook.ts` : le livre de la page de détail, chargé avec `getBook` (réponse ignorée si la page est quittée avant son arrivée)
- `pages/` et `components/` : affichage uniquement
