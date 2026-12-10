import { AppBar, Button, Container, Toolbar } from "@mui/material";
import { Link, Outlet } from "react-router";

const Layout = () => {
    return(
        <>
        <AppBar position="static">
        <Toolbar>
            <Button component={Link} to="/" color="inherit">Accueil</Button>
            <Button component={Link} to="/movies" color="inherit">Films</Button>
            <Button component={Link} to="/my-list" color="inherit">Ma liste</Button>


        </Toolbar>
        </AppBar>
        <main>
            <Container>
                <Outlet/>
            </Container>
        </main>
        </>
    )
};
export default Layout;