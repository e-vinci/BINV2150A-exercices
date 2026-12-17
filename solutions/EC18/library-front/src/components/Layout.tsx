import { Link, Outlet } from "react-router";
import type { User } from "../models/user";

interface LayoutProps {
  user: User | null;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Layout = ({ user, isLoggedIn, onLogout }: LayoutProps) => (
  <>
    <nav>
      <Link to="/">Livres</Link>
      {isLoggedIn && (
        <>
          {" | "}
          <Link to="/books/new">Ajouter un livre</Link>
          {" | "}
          <Link to="/loans">Mes emprunts</Link>
        </>
      )}
      {" | "}
      {isLoggedIn ? (
        <>
          <span>{user?.firstName} </span>
          <button onClick={onLogout}>Déconnexion</button>
        </>
      ) : (
        <>
          <Link to="/login">Connexion</Link> | <Link to="/register">Inscription</Link>
        </>
      )}
    </nav>
    <main>
      <Outlet />
    </main>
  </>
);

export default Layout;