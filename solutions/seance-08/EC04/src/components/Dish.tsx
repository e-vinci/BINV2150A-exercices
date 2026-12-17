// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Le bloc le plus répété de la page (10 plats). Toutes ses différences deviennent des props :
// - toujours là : nom et prix
// - parfois absents : ancien prix, description, note, pastilles -> props optionnelles + affichage conditionnel
import Badge from "./Badge";
import { formatPrice } from "../utils/formatPrice";

interface DishProps {
  name: string;
  price: number;
  oldPrice?: number; // prix barré (Burger du chef)
  description?: string; // absente sur la Planche du Comptoir
  note?: string; // "Pour 2 personnes", "Prix spécial cette semaine"
  isVeggie?: boolean; // "isNew" et pas "new" : new est un mot réservé de JavaScript
  isSpicy?: boolean;
  isNew?: boolean;
}

const Dish = ({
  name,
  price,
  oldPrice,
  description,
  note,
  isVeggie = false, // valeur par défaut : une pastille non précisée n'est pas affichée
  isSpicy = false,
  isNew = false,
}: DishProps) => {
  // Valeur calculée : le conteneur des pastilles n'existe que s'il y a au moins une pastille
  const hasBadges = isVeggie || isSpicy || isNew;

  return (
    <article className="dish">
      <div className="dish-header">
        <h3 className="dish-name">{name}</h3>
        <span className="dish-prices">
          {/* Attention avec && et les nombres : {0 && ...} afficherait "0". Ici un prix vaut toujours plus que 0,
              mais "oldPrice !== undefined" serait plus sûr si un prix pouvait être nul. */}
          {oldPrice && <span className="dish-old-price">{formatPrice(oldPrice)}</span>}
          <span className="dish-price">{formatPrice(price)}</span>
        </span>
      </div>
      {description && <p className="dish-description">{description}</p>}
      {note && <p className="dish-note">{note}</p>}
      {hasBadges && (
        <div className="badges">
          {isVeggie && <Badge variant="veggie">Végétarien</Badge>}
          {isSpicy && <Badge variant="spicy">Épicé</Badge>}
          {isNew && <Badge variant="new">Nouveau</Badge>}
        </div>
      )}
    </article>
  );
};

export default Dish;
