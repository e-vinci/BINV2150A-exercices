# EC16 : backend Express de la bibliothèque, CORS et proxy

- `library-backend` : le boilerplate backend de l'examen (`code-fourni/backend-boilerplate`), plus la ressource `books`
- `library-front` : `library-front` d'EC15, branché sur ce backend par le proxy de Vite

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

## Routes des livres

| Requête | Réponse |
|---|---|
| `GET /books` | `200` + les livres |
| `GET /books/:id` | `200` + le livre, `404` si l'id est inconnu (ou non numérique) |
| `POST /books` `{ title, author, year }` | `201` + le livre créé, disponible ; `400` si le corps est invalide (type guard `isNewBookDTO`) |
| `DELETE /books/:id` | `204`, `404` si l'id est inconnu |

Chaque route et chaque cas d'erreur sont testés dans `library-backend/http/books.http` (REST Client). Données de départ : 8 livres dans `data/books.json`.

## Étape 5 : l'erreur CORS

Avec `API_URL = "http://localhost:3000"` dans `services/books.service.ts` (sans proxy) :

- Console : `Access to fetch at 'http://localhost:3000/books' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- Onglet Réseau : `GET /books` marqué *CORS error* ; pourtant le terminal du backend affiche `[GET] /books` : le serveur a répondu, c'est le navigateur qui refuse la réponse au JavaScript
- `POST /books` (corps JSON) est précédé d'un preflight `OPTIONS` : Express répond `200` avec `Allow: GET, HEAD, POST` mais sans en-tête CORS, donc le `POST` n'est jamais envoyé

## Étape 6 : le proxy

`vite.config.ts` transmet `/api/...` à `http://localhost:3000/...` (préfixe retiré par `rewrite`) et `API_URL = "/api"`. Le backend n'est pas modifié pour CORS. Toutes les pages d'EC15 fonctionnent : liste, détail (`/books/999` : « Livre introuvable »), ajout, suppression ; les changements sont enregistrés dans `data/books.json`.

## Repérer la solution

Chaque partie est marquée `SOLUTION EC16 - étape N` (Ctrl+F) ; les marques `SOLUTION EC15` viennent de la copie d'EC15.

- Fichiers ajoutés au backend : `src/models/book.model.ts`, `src/mappers/books.mapper.ts`, `src/services/books.service.ts`, `src/controllers/books.controller.ts`, `http/books.http`
- Fichiers du boilerplate modifiés : `src/app.ts` (import et montage de `/books`), `src/utils/guards.ts` (import et `isNewBookDTO`)
- Frontend modifié : `vite.config.ts` (proxy), `src/services/books.service.ts` (`API_URL`, corps du `POST`, message du `400`), `src/models/book.ts` (commentaire)
- Fichier sans commentaire possible (JSON) : `library-backend/data/books.json` (étape 2, 8 livres `{ id, title, author, year, available }`)
- Repris sans modification : le reste du boilerplate backend (dont `package.json`, `env/dev.env` et `data/users.json`, utilisés à partir d'EC17) et les fichiers JSON de `library-front` d'EC15
