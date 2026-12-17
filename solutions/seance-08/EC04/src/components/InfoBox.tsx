// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Encadré "Fait maison" et encadré "Allergènes" : même cadre, couleur et texte différents.
import type { ReactNode } from "react";

interface InfoBoxProps {
  variant: "info" | "warning"; // union de chaînes : TypeScript refuse toute autre valeur
  title: string;
  children: ReactNode; // le texte de l'encadré, écrit entre <InfoBox> et </InfoBox>
}

const InfoBox = ({ variant, title, children }: InfoBoxProps) => {
  return (
    // La classe de couleur se déduit de la prop : "info-box-info" ou "info-box-warning"
    <div className={`info-box info-box-${variant}`}>
      <p className="info-box-title">{title}</p>
      <p>{children}</p>
    </div>
  );
};

export default InfoBox;
