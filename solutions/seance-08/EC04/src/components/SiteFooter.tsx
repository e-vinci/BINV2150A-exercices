// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
import OpeningRow from "./OpeningRow";

const SiteFooter = () => {
  return (
    <footer className="site-footer">
      <div>
        <h2>Horaires</h2>
        <ul className="opening-hours">
          <OpeningRow days="Lundi" />
          <OpeningRow days="Mardi au vendredi" hours="12h – 14h, 19h – 22h" />
          <OpeningRow days="Samedi" hours="19h – 23h" />
          <OpeningRow days="Dimanche" hours="12h – 15h" />
        </ul>
      </div>
      <div className="contact">
        <h2>Réservations</h2>
        <p>Par téléphone ou sur place</p>
        <p>Groupes à partir de 8 personnes : sur réservation uniquement</p>
      </div>
    </footer>
  );
};

export default SiteFooter;
