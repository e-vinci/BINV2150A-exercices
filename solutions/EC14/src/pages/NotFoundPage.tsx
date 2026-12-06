import { Link } from "react-router";

const NotFoundPage = () => (
  <>
    <p>Page introuvable.</p>
    <Link to="/">Retour aux salles</Link>
  </>
);

export default NotFoundPage;