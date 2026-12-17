import { Link, Outlet } from "react-router";

const Layout = () => (
  <>
    <nav>
      <Link to="/">Livres</Link> | <Link to="/books/new">Ajouter un livre</Link>
    </nav>
    <main>
      <Outlet />
    </main>
  </>
);

export default Layout;