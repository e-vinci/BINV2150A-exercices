# EC04 - Séance 08 : props, props optionnelles, children

Lancer : `npm install` (une fois), puis `npm run dev`.

## SOLUTION EC04 - étape 2 : l'analyse sur papier

| Bloc répété | Change à chaque fois (props) | Parfois absent (optionnel + conditionnel) | Contenu libre (children) |
|---|---|---|---|
| `InfoBox` (×2) | `variant` (info / warning), `title` | | le texte |
| `MenuSection` (×4) | `title` | `subtitle` | le contenu de la section |
| `FormulaCard` (×2) | `name`, `price` | `ribbon` (qui entraîne aussi la bordure mise en avant) | les `<li>` de la formule |
| `Dish` (×10) | `name`, `price` | `oldPrice`, `description`, `note`, `isVeggie`, `isSpicy`, `isNew` | |
| `Badge` (×9) | `variant` | | le texte de la pastille |
| `OpeningRow` (×4) | `days` | `hours` (absent = « Fermé » + style grisé) | |

`SiteHeader` et `SiteFooter` n'apparaissent qu'une fois : des composants sans props.

## Étapes 1 et 3

- CSS : `src/index.css`, repère `SOLUTION EC04 - étape 1`.
- Composants : `src/components/*.tsx`, `src/utils/formatPrice.ts` et `src/App.tsx`, repère `SOLUTION EC04 - étape 3`.

## Choix

- **Prix en nombres** (`price={14.5}`), affichés par `formatPrice` (`toFixed(2)`) : le format est décidé à un seul endroit.
- **Une prop qui en déduit deux choses** : `ribbon` décide du ruban ET de la classe `formula-card-highlighted`, `hours` absent décide du texte « Fermé » ET de la classe `opening-row-closed`. Deux props pourraient se contredire.
- **`isNew` et pas `new`** : `new` est un mot réservé, il ne peut pas servir de nom de variable dans la déstructuration.
- **Piège de `&&` avec un nombre** : `{0 && <span/>}` affiche « 0 ». Ici un prix vaut toujours plus de 0, le commentaire de `Dish.tsx` le signale.
- Pas encore de `map()` (séance 10) : `App` appelle chaque `<Dish />` à la main, mais le JSX d'un plat n'existe qu'une fois, dans `Dish.tsx`. Changer l'apparence d'un plat = changer un seul fichier.

Vérifié par programme : même arbre HTML (141 éléments) et même texte rendu que la page d'origine.
