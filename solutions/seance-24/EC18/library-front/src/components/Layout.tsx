// SOLUTION EC15 - étape 4 : fichier ajouté (en-tête commun à toutes les pages, la page courante s'affiche dans Outlet)
import { Link, Outlet } from "react-router";
import type { User } from "../models/user"; // SOLUTION EC17 - étape 5

// SOLUTION EC17 - étapes 5 et 6 : l'en-tête dépend de l'utilisateur connecté
interface LayoutProps {
  user: User | null;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Layout = ({ user, isLoggedIn, onLogout }: LayoutProps) => (
  <>
    <header>
      <Link to="/">Livres</Link>
      {/* SOLUTION EC17 - étape 6 : lien visible seulement pour un utilisateur connecté */}
      {isLoggedIn && <Link to="/books/new">Ajouter un livre</Link>}
      {/* SOLUTION EC18 - étape 6 : page « Mes emprunts », pour un utilisateur connecté */}
      {isLoggedIn && <Link to="/loans">Mes emprunts</Link>}
      <span className="spacer" />
      {/* SOLUTION EC17 - étape 5 : prénom et « Déconnexion », ou « Connexion » et « Inscription » */}
      {isLoggedIn ? (
        <>
          <span>{user?.firstName}</span> {/* user vaut null le temps que GET /auth/me réponde */}
          <button onClick={onLogout}>Déconnexion</button>
        </>
      ) : (
        <>
          <Link to="/login">Connexion</Link>
          <Link to="/register">Inscription</Link>
        </>
      )}
    </header>
    <main>
      <Outlet />
    </main>
  </>
);

export default Layout;
