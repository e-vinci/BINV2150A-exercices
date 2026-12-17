import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, Outlet } from "react-router";

interface LayoutProps {
  title: string;
  favoritesCount: number;
}

const Layout = ({ title, favoritesCount }: LayoutProps) => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
            {title}
          </Typography>
          <Button component={Link} to="/" color="inherit">
            Recettes
          </Button>
          <Button component={Link} to="/recipes/new" color="inherit">
            Ajouter une recette
          </Button>
          <Typography>{favoritesCount} favori(s)</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" component="main">
        <Outlet />
      </Container>
      <footer>&copy; 2026 MiamMiam</footer>
    </>
  );
};

export default Layout;