// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Une ligne des horaires. Sans heures, le restaurant est fermé ce jour-là : une seule prop optionnelle
// décide à la fois du texte ("Fermé") et du style (classe opening-row-closed).
interface OpeningRowProps {
  days: string;
  hours?: string;
}

const OpeningRow = ({ days, hours }: OpeningRowProps) => {
  const isClosed = hours === undefined;

  return (
    <li className={isClosed ? "opening-row opening-row-closed" : "opening-row"}>
      <span>{days}</span>
      <span>{isClosed ? "Fermé" : hours}</span>
    </li>
  );
};

export default OpeningRow;
