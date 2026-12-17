// SOLUTION S24 - état des séances 07 à 23 (séances 09 et 15) : en-tête du boilerplate réécrit avec MUI et NavLink
import { Alert, AppBar, Badge, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, NavLink, Outlet } from "react-router";
import type { User } from "../models/user";

interface LayoutProps {
  user: User | null;
  isLoggedIn: boolean;
  onLogout: () => void;
  // SOLUTION S24 - étape 6 : nombre de favoris de l'utilisateur connecté et erreur éventuelle d'un favori
  favoriteCount: number;
  favoritesError: string | null;
}

// SOLUTION S24 - état des séances 07 à 23 (séance 15) : NavLink ajoute la classe active au lien de la page courante
const navSx = { "&.active": { textDecoration: "underline" } };

const Layout = ({ user, isLoggedIn, onLogout, favoriteCount, favoritesError }: LayoutProps) => (
  <>
    {/* SOLUTION S24 - état des séances 07 à 23 (séance 09) : AppBar et Toolbar à la place de <header> */}
    <AppBar position="static">
      <Toolbar sx={{ flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, color: "inherit", textDecoration: "none" }}>
          MiamMiam
        </Typography>
        <Button component={NavLink} to="/" end color="inherit" sx={navSx}>
          Recettes
        </Button>
        {/* SOLUTION S24 - état des séances 07 à 23 (séance 23) : liens réservés à un utilisateur connecté */}
        {isLoggedIn ? (
          <>
            <Button component={NavLink} to="/recipes/new" color="inherit" sx={navSx}>
              Ajouter une recette
            </Button>
            {/* SOLUTION S24 - étape 6 : page « Mes favoris » */}
            <Button component={NavLink} to="/favorites" color="inherit" sx={navSx}>
              <Badge badgeContent={favoriteCount} color="secondary" showZero>
                Mes favoris
              </Badge>
            </Button>
            {/* SOLUTION S24 - étape 8 : page « Mes recettes » */}
            <Button component={NavLink} to="/my-recipes" color="inherit" sx={navSx}>
              Mes recettes
            </Button>
            {/* SOLUTION S24 - état des séances 07 à 23 (séance 23) : user vaut null le temps que GET /auth/me réponde */}
            <Button onClick={onLogout} color="inherit">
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
    {/* SOLUTION S24 - étape 6 : un favori refusé par le serveur s'affiche ici, quelle que soit la page */}
    {favoritesError && <Alert severity="error">{favoritesError}</Alert>}
    {/* SOLUTION S24 - état des séances 07 à 23 (séance 09) : Container MUI à la place de <main> */}
    <Container sx={{ py: 4 }}>
      <Outlet />
    </Container>
  </>
);

export default Layout;
