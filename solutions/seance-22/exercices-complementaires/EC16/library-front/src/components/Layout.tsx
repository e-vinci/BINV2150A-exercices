import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, Outlet } from "react-router";

const Layout = () => {
    return(
        <>
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="h1" sx={{flexGrow:1}}>Bibliothèque</Typography>
                <Button color="inherit" component={Link} to="/">Livres</Button>
                <Button color="inherit" component={Link} to="/books/new">Ajouter un livre</Button>
            </Toolbar>
        </AppBar>
        <main>
            <Container sx={{p:2}}>
                <Outlet/>
            </Container>
        </main>
        </>
    )
};
export default Layout;
