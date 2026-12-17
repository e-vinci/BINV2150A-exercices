import { Link } from "react-router";

const NotFoundPage = () => (
  <>
    <p>Page introuvable.</p>
    <Link to="/">Retour aux livres</Link>
  </>
);

export default NotFoundPage;