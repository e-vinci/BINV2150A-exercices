// SOLUTION EC15 - étape 4 : fichier ajouté (en-tête commun à toutes les pages, la page courante s'affiche dans Outlet)
import { Link, Outlet } from "react-router";

const Layout = () => (
  <>
    <header>
      <Link to="/">Livres</Link>
      <Link to="/books/new">Ajouter un livre</Link>
    </header>
    <main>
      <Outlet />
    </main>
  </>
);

export default Layout;
