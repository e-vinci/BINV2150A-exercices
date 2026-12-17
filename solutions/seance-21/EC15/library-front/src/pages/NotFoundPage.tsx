// SOLUTION EC15 - étape 1 : fichier ajouté (page affichée pour une adresse inconnue)
import { Link } from "react-router";

const NotFoundPage = () => (
  <>
    <h1>Page introuvable</h1>
    <Link to="/">Retour à la liste des livres</Link>
  </>
);

export default NotFoundPage;
