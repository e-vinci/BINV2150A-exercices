// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Une formule du midi : nom, prix, éventuellement un ruban, et la liste de ce qu'elle contient.
import type { ReactNode } from "react";
import { formatPrice } from "../utils/formatPrice";

interface FormulaCardProps {
  name: string;
  price: number;
  ribbon?: string; // texte du ruban ("Le plus choisi") ; absent sur la formule Express
  children: ReactNode; // les <li> de la formule
}

const FormulaCard = ({ name, price, ribbon, children }: FormulaCardProps) => {
  // Une carte avec ruban est aussi mise en avant : la bordure se déduit du ruban, pas besoin d'une 2e prop
  const className = ribbon ? "formula-card formula-card-highlighted" : "formula-card";

  return (
    <div className={className}>
      {ribbon && <span className="formula-ribbon">{ribbon}</span>}
      <div className="formula-header">
        <h3 className="formula-name">{name}</h3>
        <span className="formula-price">{formatPrice(price)}</span>
      </div>
      <ul>{children}</ul>
    </div>
  );
};

export default FormulaCard;
