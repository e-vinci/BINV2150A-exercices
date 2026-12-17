// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Les 4 sections de la carte (Formules, Entrées, Plats, Desserts) : un titre, parfois un sous-titre,
// et un contenu différent à chaque fois -> children.
import type { ReactNode } from "react";

interface MenuSectionProps {
  title: string;
  subtitle?: string; // optionnelle : "Entrées" et "Desserts" n'en ont pas
  children: ReactNode;
}

const MenuSection = ({ title, subtitle, children }: MenuSectionProps) => {
  return (
    <section className="menu-section">
      <h2 className="section-title">{title}</h2>
      {/* Affichage conditionnel : sans sous-titre, pas de <p> vide dans la page */}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="section-content">{children}</div>
    </section>
  );
};

export default MenuSection;
