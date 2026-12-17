// En-tête du boilerplate réécrit avec MUI et NavLink (séances 09 et 15)
import { Alert, AppBar, Badge, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, NavLink, Outlet } from "react-router";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3

interface LayoutProps {
  // SOLUTION Context - étape 3 : user, isLoggedIn et onLogout ne sont plus des props, Layout lit le contexte
  // Nombre de favoris de l'utilisateur connecté et erreur éventuelle d'un favori
  favoriteCount: number;
  favoritesError: string | null;
}

// NavLink ajoute la classe active au lien de la page courante (séance 15)
const navSx = { "&.active": { textDecoration: "underline" } };

// SOLUTION Context - étape 3 : un corps de fonction, pour appeler useAuthContext avant le JSX
const Layout = ({ favoriteCount, favoritesError }: LayoutProps) => {
  const { token, user, logout } = useAuthContext(); // SOLUTION Context - étape 3

  return (
    <>
      {/* AppBar et Toolbar à la place de <header> (séance 09) */}
      <AppBar position="static">
        <Toolbar sx={{ flexWrap: "wrap", gap: 1 }}>
          <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, color: "inherit", textDecoration: "none" }}>
            MiamMiam
          </Typography>
          <Button component={NavLink} to="/" end color="inherit" sx={navSx}>
            Recettes
          </Button>
          {/* Liens réservés à un utilisateur connecté (séance 23) */}
          {/* SOLUTION Context - étape 3 : token, lu dans le contexte, remplace la prop isLoggedIn */}
          {token ? (
            <>
              <Button component={NavLink} to="/recipes/new" color="inherit" sx={navSx}>
                Ajouter une recette
              </Button>
              {/* Page « Mes favoris » */}
              <Button component={NavLink} to="/favorites" color="inherit" sx={navSx}>
                <Badge badgeContent={favoriteCount} color="secondary" showZero>
                  Mes favoris
                </Badge>
              </Button>
              {/* Page « Mes recettes » */}
              <Button component={NavLink} to="/my-recipes" color="inherit" sx={navSx}>
                Mes recettes
              </Button>
              {/* user vaut null le temps que GET /auth/me réponde (séance 23) */}
              {/* SOLUTION Context - étape 3 : logout et user viennent du contexte */}
              <Button onClick={logout} color="inherit">
                Déconnexion {user?.firstName}
              </Button>
            </>
          ) : (
            <>
              <Button component={NavLink} to="/login" color="inherit" sx={navSx}>
                Connexion
              </Button>
              <Button component={NavLink} to="/register" color="inherit" sx={navSx}>
                Inscription
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      {/* Un favori refusé par le serveur s'affiche ici, quelle que soit la page */}
      {favoritesError && <Alert severity="error">{favoritesError}</Alert>}
      {/* Container MUI à la place de <main> (séance 09) */}
      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  );
};

export default Layout;
