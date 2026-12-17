// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Petite pastille "Végétarien", "Épicé" ou "Nouveau" : seule la couleur et le texte changent.
import type { ReactNode } from "react";

interface BadgeProps {
  variant: "veggie" | "spicy" | "new";
  children: ReactNode; // le texte de la pastille
}

const Badge = ({ variant, children }: BadgeProps) => {
  return <span className={`badge badge-${variant}`}>{children}</span>;
};

export default Badge;
