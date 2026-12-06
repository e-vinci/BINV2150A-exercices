import { Link, Outlet } from "react-router";

const Layout = () => (
  <>
    <nav>
      <Link to="/">Salles</Link> | <Link to="/reservations">Réservations</Link>
    </nav>
    <main>
      <Outlet />
    </main>
  </>
);

export default Layout;